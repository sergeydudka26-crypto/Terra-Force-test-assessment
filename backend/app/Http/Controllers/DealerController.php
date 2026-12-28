<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\DealerRequest;
use App\Http\Resources\DealerResource;
use App\Models\Dealer;
use App\Support\ListQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class DealerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(DealerRequest $request): AnonymousResourceCollection
    {
        $query = Dealer::query()->with('manufacturers')->withCount(['cars', 'employees']);

        // Manual Filters
        $filters = $request->input('filter', []);
        if (isset($filters['cars_count'])) {
            $query->has('cars', '=', (int) $filters['cars_count']);
        }
        if (isset($filters['employees_count'])) {
            $query->has('employees', '=', (int) $filters['employees_count']);
        }

        $allowedFilters = [
            'name' => 'dealers.name',
            'address' => 'dealers.address',
        ];
        $allowedSorts = ['id', 'name', 'address', 'cars_count', 'employees_count'];

        $listQuery = new ListQuery($query, $request, $allowedFilters, $allowedSorts);
        $paginator = $listQuery->apply();

        return DealerResource::collection($paginator);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(DealerRequest $request): JsonResponse
    {
        $data = $request->validated();

        $manufacturersIds = $data['manufacturer_id'];
        unset($data['manufacturer_id']);

        $dealer = DB::transaction(function () use ($data, $manufacturersIds): Dealer {
            $dealer = Dealer::create($data);
            $dealer->manufacturers()->sync($manufacturersIds);

            return $dealer;
        });

        return (new DealerResource($dealer->load('manufacturers')->loadCount(['cars', 'employees'])))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Dealer $dealer): DealerResource
    {
        return new DealerResource($dealer->load('manufacturers')->loadCount(['cars', 'employees']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(DealerRequest $request, Dealer $dealer): DealerResource
    {
        $data = $request->validated();

        $manufacturersIds = $data['manufacturer_id'];
        unset($data['manufacturer_id']);

        DB::transaction(function () use ($data, $manufacturersIds, $dealer): void {
            $dealer->update($data);
            $dealer->manufacturers()->sync($manufacturersIds);
        });

        return new DealerResource($dealer->load('manufacturers')->loadCount(['cars', 'employees']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Dealer $dealer): JsonResponse
    {
        if ($dealer->cars()->exists() || $dealer->employees()->exists()) {
            return response()->json([
                'message' => __('backend.error.cannot_delete_with_relations'),
            ], 409);
        }

        $dealer->delete();

        return response()->json(null, 204);
    }
}
