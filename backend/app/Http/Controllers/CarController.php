<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CarController extends Controller
{
    private const FILTERABLE_FIELDS = [
        'id',
        'model',
        'manufacturer',
        'dealer',
        'size',
        'color',
        'fuel'
    ];

    private const VALIDATE_FIELDS = [
        'manufacturer_id' => ['required', 'integer', 'exists:manufacturers,id'],
        'dealer_id' => ['required', 'integer', 'exists:dealers,id'],
        'model' => ['required', 'string', 'min:2', 'max:255'],
        'size' => ['required', 'string', 'min:2', 'max:100'],
        'color' => ['required', 'string', 'min:2', 'max:100'],
        'fuel' => ['required', 'string', 'min:2', 'max:100'],
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $allowedFields = implode(',', self::FILTERABLE_FIELDS);

        $input = $request->validate([
            'filter' => ['sometimes', 'array:' . $allowedFields],
            'filter.*' => ['string', 'max:255'],
            'sort' => ['sometimes', 'array:' . $allowedFields],
            'sort.*' => ['in:asc,desc'],
            'page' => ['sometimes', 'integer', 'min:1'],
            'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ]);

        $sort = $input['sort'] ?? [];

        $query = Car::with(['manufacturer', 'dealer']);

        foreach ($input['filter'] ?? [] as $field => $value) {
            if ($field === 'manufacturer' || $field === 'dealer') {
                $query->whereHas($field, function ($relationQuery) use ($value) {
                    $relationQuery->where('name', 'like', "%{$value}%");
                });
            } else {
                $query->where("cars.{$field}", 'like', "%{$value}%");
            }
        }

        foreach ($sort as $field => $direction) {
            if ($field === 'manufacturer') {
                $query->orderBy(
                    Manufacturer::query()
                        ->select('name')
                        ->whereColumn('manufacturers.id', 'cars.manufacturer_id'),
                    $direction
                );
            } elseif ($field === 'dealer') {
                $query->orderBy(
                    Dealer::query()
                        ->select('name')
                        ->whereColumn('dealers.id', 'cars.dealer_id'),
                    $direction
                );
            } else {
                $query->orderBy("cars.{$field}", $direction);
            }
        }

        return response()->json(
            $query->paginate($input['limit'] ?? 10)
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate(self::VALIDATE_FIELDS);

        $car = Car::create($data);

        Dealer::find($data['dealer_id'])
            ?->manufacturers()
            ->syncWithoutDetaching([$data['manufacturer_id']]);

        return response()->json($car->load(['manufacturer', 'dealer']), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car): JsonResponse
    {
        return response()->json($car->load(['manufacturer', 'dealer']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Car $car): JsonResponse
    {
        $data = $request->validate(self::VALIDATE_FIELDS);

        $car->update($data);

        Dealer::find($data['dealer_id'])
            ?->manufacturers()
            ->syncWithoutDetaching([$data['manufacturer_id']]);

        return response()->json($car->load(['manufacturer', 'dealer']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car): JsonResponse
    {
        $car->delete();
        return response()->json(null, 204);
    }
}
