<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\SaleRequest;
use App\Http\Resources\SaleResource;
use App\Models\Sale;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class SaleController extends Controller
{
    public function index(SaleRequest $request): AnonymousResourceCollection
    {
        $input = $request->validated();

        $query = Sale::query()
            ->with([
                'car' => fn ($q) => $q->withTrashed(),
                'dealer' => fn ($q) => $q->withTrashed(),
                'employee' => fn ($q) => $q->withTrashed(),
            ]);

        // Filters
        if (! empty($input['filter'])) {
            foreach ($input['filter'] as $field => $value) {
                if (in_array($field, ['dealer_id', 'employee_id', 'car_id'])) {
                    $query->where($field, (int) $value);
                } elseif ($field === 'from') {
                    $query->where('sold_at', '>=', $value);
                } elseif ($field === 'to') {
                    $query->where('sold_at', '<=', $value);
                }
            }
        }

        // Sort
        if (! empty($input['sort'])) {
            foreach ($input['sort'] as $field => $direction) {
                $query->orderBy($field, $direction);
            }
        }

        return SaleResource::collection($query->paginate($input['limit'] ?? 10));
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
