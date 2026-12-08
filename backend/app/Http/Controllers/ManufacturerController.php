<?php

namespace App\Http\Controllers;

use App\Models\Manufacturer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ManufacturerController extends Controller
{
    private const FILTERABLE_FIELDS = [
        'id',
        'name',
        'country',
        'cars_count',
        'dealers_count',
    ];

    private const VALIDATE_FIELDS = [
        'name' => ['required', 'string', 'min:2', 'max:255'],
        'country' => ['required', 'string', 'min:2', 'max:255'],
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
            'filter.cars_count' => ['sometimes', 'integer', 'min:0'],
            'filter.dealers_count' => ['sometimes', 'integer', 'min:0'],
            'sort' => ['sometimes', 'array:' . $allowedFields],
            'sort.*' => ['in:asc,desc'],
            'page' => ['sometimes', 'integer', 'min:1'],
            'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ]);

        $query = Manufacturer::withCount(['cars', 'dealers']);

        foreach ($input['filter'] ?? [] as $field => $value) {
            if ($field === 'cars_count') {
                $query->has(
                    'cars',
                    '=',
                    (int) $value
                );
            } else if ($field === 'dealers_count') {
                $query->has(
                    'dealers',
                    '=',
                    (int) $value
                );
            } else {
                $query->where("manufacturers.{$field}", 'like', "%{$value}%");
            }
        }

        foreach ($input['sort'] ?? [] as $field => $direction) {
            if ($field === 'dealers_count') {
                $query->orderBy("dealers_count", $direction);
            } else if ($field === 'cars_count') {
                $query->orderBy("cars_count", $direction);
            } else {
                $query->orderBy("manufacturers.{$field}", $direction);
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

        return response()->json(Manufacturer::create($data), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Manufacturer $manufacturer): JsonResponse
    {
        return response()->json($manufacturer);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Manufacturer $manufacturer): JsonResponse
    {
        $data = $request->validate(self::VALIDATE_FIELDS);

        $manufacturer->update($data);
        return response()->json($manufacturer);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Manufacturer $manufacturer): JsonResponse
    {
        $manufacturer->delete();
        return response()->json(null, 204);
    }
}
