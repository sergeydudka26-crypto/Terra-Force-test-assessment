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

        return $this->query->paginate((int) $this->request->get('per_page', 15));
    }

    protected function applyFilters(): void
    {
        foreach ($this->allowedFilters as $filter => $map) {
            if ($this->request->has($filter)) {
                $value = $this->request->get($filter);
                if (is_array($map)) {
                    $this->query->whereHas($map['relation'], function ($q) use ($map, $value) {
                        $q->where($map['column'], 'like', "%{$value}%");
                    });
                } else {
                    $this->query->where($map, 'like', "%{$value}%");
                }
            }
        }
    }

    protected function applySorts(): void
    {
        if ($this->request->has('sort')) {
            $sort = $this->request->get('sort');
            $direction = str_starts_with($sort, '-') ? 'desc' : 'asc';
            $field = ltrim($sort, '-');

            if (in_array($field, $this->allowedSorts)) {
                $this->query->orderBy($field, $direction);
            }
        }
    }
}
