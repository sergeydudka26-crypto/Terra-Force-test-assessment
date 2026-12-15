<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\CarRequest;
use App\Http\Resources\CarResource;
use App\Models\Car;
use App\Support\ListQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class CarController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(CarRequest $request): AnonymousResourceCollection
    {
        $query = Car::with(['manufacturer', 'dealer']);

        $allowedFilters = [
            'model' => 'cars.model',
            'color' => 'cars.color',
            'vin' => 'cars.vin',
            'status' => 'cars.status',
            'manufacturer' => ['relation' => 'manufacturer', 'column' => 'name'],
            'dealer' => ['relation' => 'dealer', 'column' => 'name'],
        ];

        $allowedSorts = [
            'id',
            'model',
            'year',
            'price',
        ];

        $listQuery = new ListQuery($query, $request, $allowedFilters, $allowedSorts);
        $paginator = $listQuery->apply();

        return CarResource::collection($paginator);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CarRequest $request): CarResource
    {
        $data = $request->validated();

        $car = DB::transaction(fn (): Car => Car::create($data));

        return new CarResource($car->load(['manufacturer', 'dealer']));
    }

    /**
     * Display the specified resource.
     */
    public function show(Car $car): CarResource
    {
        return new CarResource($car->load(['manufacturer', 'dealer']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CarRequest $request, Car $car): CarResource
    {
        $data = $request->validated();

        DB::transaction(function () use ($car, $data): void {
            $car->update($data);
        });

        return new CarResource($car->load(['manufacturer', 'dealer']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Car $car): JsonResponse
    {
        $car->delete();

        return response()->json(null, 204);
    }
}
