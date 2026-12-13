<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\ManufacturerRequest;
use App\Models\Manufacturer;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class ManufacturerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(ManufacturerRequest $request): JsonResponse
    {
        $input = $request->validated();

        $query = Manufacturer::withCount(['cars', 'dealers']);

        foreach ($input['filter'] ?? [] as $field => $value) {
            if ($field === 'cars_count') {
                $query->has(
                    'cars',
                    '=',
                    (int) $value
                );
            } elseif ($field === 'dealers_count') {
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
                $query->orderBy('dealers_count', $direction);
            } elseif ($field === 'cars_count') {
                $query->orderBy('cars_count', $direction);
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
    public function store(ManufacturerRequest $request): JsonResponse
    {
        $data = $request->validated();

        $dealerIds = $data['dealer_id'];
        unset($data['dealer_id']);

        $manufacturer = DB::transaction(function () use ($data, $dealerIds): Manufacturer {
            $manufacturer = Manufacturer::create($data);
            $manufacturer->dealers()->sync($dealerIds);

            return $manufacturer;
        });

        return response()->json($manufacturer->load('dealers'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Manufacturer $manufacturer): JsonResponse
    {
        return response()->json($manufacturer->load('dealers')->loadCount(['cars', 'dealers']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ManufacturerRequest $request, Manufacturer $manufacturer): JsonResponse
    {
        $data = $request->validated();

        $dealerIds = $data['dealer_id'];
        unset($data['dealer_id']);

        DB::transaction(function () use ($data, $dealerIds, $manufacturer): void {
            $manufacturer->update($data);
            $manufacturer->dealers()->sync($dealerIds);
        });

        return response()->json($manufacturer->load('dealers'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Manufacturer $manufacturer): JsonResponse
    {
        if ($manufacturer->cars()->exists() || $manufacturer->employees()->exists()) {
            return response()->json([
                'message' => 'You can\'t delete entity with relations.',
            ], 409);
        }

        $manufacturer->delete();

        return response()->json(null, 204);
    }
}
