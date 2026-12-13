<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\DealerRequest;
use App\Models\Dealer;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DealerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(DealerRequest $request): JsonResponse
    {
        $input = $request->validated();

        $query = Dealer::with('manufacturers')->withCount(['cars', 'employees']);

        foreach ($input['filter'] ?? [] as $field => $value) {
            if ($field === 'cars_count') {
                $query->has('cars', '=', (int) $value);
            } elseif ($field === 'employees_count') {
                $query->has('employees', '=', (int) $value);
            } else {
                $query->where("dealers.{$field}", 'like', "%{$value}%");
            }
        }

        foreach ($input['sort'] ?? [] as $field => $direction) {
            if ($field === 'cars_count') {
                $query->orderBy('cars_count', $direction);
            } elseif ($field === 'employees_count') {
                $query->orderBy('employees_count', $direction);
            } else {
                $query->orderBy("dealers.{$field}", $direction);
            }
        }

        return response()->json(
            $query->paginate($input['limit'] ?? 10)
        );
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

        return response()->json($dealer->load('manufacturers'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Dealer $dealer): JsonResponse
    {
        return response()->json($dealer->load('manufacturers')->loadCount(['cars', 'employees']));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(DealerRequest $request, Dealer $dealer): JsonResponse
    {
        $data = $request->validated();

        $manufacturersIds = $data['manufacturer_id'];
        unset($data['manufacturer_id']);

        DB::transaction(function () use ($data, $manufacturersIds, $dealer): void {
            $dealer->update($data);
            $dealer->manufacturers()->sync($manufacturersIds);
        });

        return response()->json($dealer->load('manufacturers'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Dealer $dealer): JsonResponse
    {
        if ($dealer->cars()->exists() || $dealer->employees()->exists()) {
            return response()->json([
                'message' => 'You can\'t delete entity with relations.',
            ], 409);
        }

        $dealer->delete();

        return response()->json(null, 204);
    }
}
