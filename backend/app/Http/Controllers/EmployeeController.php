<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\EmployeeRequest;
use App\Http\Resources\EmployeeResource;
use App\Models\Employee;
use App\Support\ListQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(EmployeeRequest $request): AnonymousResourceCollection
    {
        $query = Employee::query()->with(['dealer']);

        // Manual Filters
        $filters = $request->input('filter', []);
        if (isset($filters['dealer_id'])) {
            $query->where('dealer_id', (int) $filters['dealer_id']);
        }

        $allowedFilters = [
            'first_name' => 'employees.first_name',
            'last_name' => 'employees.last_name',
            'email' => 'employees.email',
        ];
        $allowedSorts = ['id', 'first_name', 'last_name', 'email', 'dealer_id'];

        $listQuery = new ListQuery($query, $request, $allowedFilters, $allowedSorts);
        $paginator = $listQuery->apply();

        return EmployeeResource::collection($paginator);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(EmployeeRequest $request): JsonResponse
    {
        $data = $request->validated();

        $employee = DB::transaction(fn (): Employee => Employee::create($data));

        return (new EmployeeResource($employee->load(['dealer'])))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Employee $employee): EmployeeResource
    {
        return new EmployeeResource($employee->load(['dealer']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(EmployeeRequest $request, Employee $employee): EmployeeResource
    {
        $data = $request->validated();

        DB::transaction(function () use ($employee, $data): void {
            $employee->update($data);
        });

        return new EmployeeResource($employee->load(['dealer']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Employee $employee): JsonResponse
    {
        if ($employee->employee()->exists()) {
            return response()->json([
                'message' => __('backend.error.cannot_delete_employee_linked'),
            ], 409);
        }

        $employee->delete();

        return response()->json(null, 204);
    }
}
