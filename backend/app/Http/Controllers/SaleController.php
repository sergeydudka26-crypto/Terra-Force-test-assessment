<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\SaleRequest;
use App\Http\Resources\SaleResource;
use App\Models\Sale;
use App\Support\ListQuery;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class SaleController extends Controller
{
    public function index(SaleRequest $request): AnonymousResourceCollection
    {
        $query = Sale::query()
            ->with([
                'car' => fn ($q) => $q->withTrashed(),
                'dealer' => fn ($q) => $q->withTrashed(),
                'employee' => fn ($q) => $q->withTrashed(),
            ]);

        // Manual Filters
        $filters = $request->input('filter', []);
        if (isset($filters['dealer_id'])) {
            $query->where('dealer_id', (int) $filters['dealer_id']);
        }
        if (isset($filters['employee_id'])) {
            $query->where('employee_id', (int) $filters['employee_id']);
        }
        if (isset($filters['car_id'])) {
            $query->where('car_id', (int) $filters['car_id']);
        }
        if (isset($filters['from'])) {
            $query->where('sold_at', '>=', $filters['from']);
        }
        if (isset($filters['to'])) {
            $query->where('sold_at', '<=', $filters['to']);
        }

        $allowedFilters = [];
        $allowedSorts = ['id', 'sold_at', 'price'];

        $listQuery = new ListQuery($query, $request, $allowedFilters, $allowedSorts);
        $paginator = $listQuery->apply();

        return SaleResource::collection($paginator);
    }

    public function show(Sale $sale): SaleResource
    {
        return new SaleResource($sale->load([
            'car' => fn ($q) => $q->withTrashed(),
            'dealer' => fn ($q) => $q->withTrashed(),
            'employee' => fn ($q) => $q->withTrashed(),
        ]));
    }
}
