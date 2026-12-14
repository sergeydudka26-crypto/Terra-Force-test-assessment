<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\EmployeeRequest;
use App\Models\Employee;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(EmployeeRequest $request): JsonResponse
    {
        $input = $request->validated();

        $query = Employee::with(['manufacturer', 'dealer']);

        foreach ($input['filter'] ?? [] as $field => $value) {
            if ($field === 'manufacturer_id' || $field === 'dealer_id') {
                $query->where($field, (int) $value);
            } else {
                $query->where("employees.{$field}", 'like', "%{$value}%");
            }
        }

        foreach ($input['sort'] ?? [] as $field => $direction) {
            $query->orderBy("employees.{$field}", $direction);
        }

        return response()->json(
            $query->paginate($input['limit'] ?? 10)
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(EmployeeRequest $request): JsonResponse
    {
        $data = $request->validated();

        $employee = DB::transaction(fn (): Employee => Employee::create($data));

        return response()->json($employee->load(['manufacturer', 'dealer']), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Employee $employee): JsonResponse
    {
        return response()->json($employee->load(['manufacturer', 'dealer']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(EmployeeRequest $request, Employee $employee): JsonResponse
    {
        $data = $request->validated();

        DB::transaction(function () use ($employee, $data): void {
            $employee->update($data);
        });

        return response()->json($employee->load(['manufacturer', 'dealer']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Employee $employee): JsonResponse
    {
        if ($employee->headOfDepartment()->exists()) {
            return response()->json([
                'message' => 'You can\'t delete an employee linked to a user.',
            ], 409);
        }

        $employee->delete();

        return response()->json(null, 204);
    }
}
