<?php

declare(strict_types=1);

namespace App\Support;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

/**
 * @template TModel of Model
 */
class ListQuery
{
    /**
     * @param  Builder<TModel>  $query
     * @param  array<string, string|array{relation: string, column: string}>  $allowedFilters
     * @param  array<string>  $allowedSorts
     */
    public function __construct(
        protected Builder $query,
        protected Request $request,
        protected array $allowedFilters = [],
        protected array $allowedSorts = [],
    ) {}

    /**
     * @return LengthAwarePaginator<int, TModel>
     */
    public function apply(): LengthAwarePaginator
    {
        $this->applyFilters();
        $this->applySorts();

        return $this->query->paginate((int) $this->request->get('limit', 15));
    }

    protected function applyFilters(): void
    {
        $filterInput = $this->request->input('filter', []);

        foreach ($this->allowedFilters as $filter => $map) {
            // Check for ?filter[name]=...
            if (isset($filterInput[$filter])) {
                $this->applyFilter($map, $filterInput[$filter]);
            }
            // Check for ?name=... (flat)
            elseif ($this->request->has($filter)) {
                $this->applyFilter($map, $this->request->get($filter));
            }
        }
    }

    /**
     * @param  string|array{relation: string, column: string}  $map
     */
    protected function applyFilter(string|array $map, mixed $value): void
    {
        if (is_array($map)) {
            $this->query->whereHas($map['relation'], function ($q) use ($map, $value) {
                $q->where($map['column'], 'like', "%{$value}%");
            });
        } else {
            $this->query->where($map, 'like', "%{$value}%");
        }
    }

    protected function applySorts(): void
    {
        $sortInput = $this->request->input('sort');

        if (is_array($sortInput)) {
            foreach ($sortInput as $field => $direction) {
                if (in_array($field, $this->allowedSorts)) {
                    $this->query->orderBy($field, $direction);
                }
            }
        } elseif (is_string($sortInput)) {
            $direction = str_starts_with($sortInput, '-') ? 'desc' : 'asc';
            $field = ltrim($sortInput, '-');

            if (in_array($field, $this->allowedSorts)) {
                $this->query->orderBy($field, $direction);
            }
        }
    }
}
