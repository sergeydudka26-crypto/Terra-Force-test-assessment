<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\ManufacturerRequest;
use App\Http\Resources\ManufacturerResource;
use App\Models\Manufacturer;
use App\Support\ListQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class ManufacturerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(ManufacturerRequest $request): AnonymousResourceCollection
    {
        $query = Manufacturer::query()->withCount(['cars', 'dealers']);

        // Manual Filters
        $filters = $request->input('filter', []);
        if (isset($filters['cars_count'])) {
            $query->has('cars', '=', (int) $filters['cars_count']);
        }
        if (isset($filters['dealers_count'])) {
            $query->has('dealers', '=', (int) $filters['dealers_count']);
        }

        $allowedFilters = [
            'name' => 'manufacturers.name',
            'country' => 'manufacturers.country',
        ];
        $allowedSorts = ['id', 'name', 'country', 'cars_count', 'dealers_count'];

        $listQuery = new ListQuery($query, $request, $allowedFilters, $allowedSorts);
        $paginator = $listQuery->apply();

        return ManufacturerResource::collection($paginator);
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

        return (new ManufacturerResource($manufacturer->load('dealers')->loadCount(['cars', 'dealers'])))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Manufacturer $manufacturer): ManufacturerResource
    {
        return new ManufacturerResource($manufacturer->load('dealers')->loadCount(['cars', 'dealers']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ManufacturerRequest $request, Manufacturer $manufacturer): ManufacturerResource
    {
        $data = $request->validated();

        $dealerIds = $data['dealer_id'];
        unset($data['dealer_id']);

        DB::transaction(function () use ($data, $dealerIds, $manufacturer): void {
            $manufacturer->update($data);
            $manufacturer->dealers()->sync($dealerIds);
        });

        return new ManufacturerResource($manufacturer->load('dealers')->loadCount(['cars', 'dealers']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Manufacturer $manufacturer): JsonResponse
    {
        if ($manufacturer->cars()->exists()) {
            return response()->json([
                'message' => __('backend.error.cannot_delete_with_relations'),
            ], 409);
        }

        $manufacturer->delete();

        return response()->json(null, 204);
    }
}
