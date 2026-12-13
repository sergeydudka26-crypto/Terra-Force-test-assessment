<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\CarRequest;
use App\Models\Car;
use App\Models\Dealer;
use App\Models\Manufacturer;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class CarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(CarRequest $request): JsonResponse
    {
        $input = $request->validated();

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
    public function store(CarRequest $request): JsonResponse
    {
        $data = $request->validated();

        $car = DB::transaction(fn (): Car => Car::create($data));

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
    public function update(CarRequest $request, Car $car): JsonResponse
    {
        $data = $request->validated();

        DB::transaction(function () use ($car, $data): void {
            $car->update($data);
        });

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
