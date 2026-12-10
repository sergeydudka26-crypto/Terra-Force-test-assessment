<?php

namespace App\Http\Controllers;

use App\Models\Dealer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DealerController extends Controller
{
    private const FILTERABLE_FIELDS = [
        'id',
        'name',
        'city',
        'country',
        'employees_count',
        'cars_count',
    ];

    private const VALIDATE_FIELDS = [
        'name' => ['required', 'string', 'min:2', 'max:255'],
        'city' => ['required', 'string', 'min:2', 'max:255'],
        'country' => ['required', 'string', 'min:2', 'max:255'],
        'employees_count' => ['required', 'integer', 'min:0'],
        'manufacturer_id' => ['sometimes', 'array'],
        'manufacturer_id.*' => ['integer', 'distinct', 'exists:manufacturers,id'],
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $allowedFields = implode(',', self::FILTERABLE_FIELDS);

        $input = $request->validate([
            'filter' => ['sometimes', 'array:' . $allowedFields],
            'filter.*' => ['string', 'max:255'],
            'filter.cars_count' => ['sometimes', 'integer', 'min:0'],
            'sort' => ['sometimes', 'array:' . $allowedFields],
            'sort.*' => ['in:asc,desc'],
            'page' => ['sometimes', 'integer', 'min:1'],
            'limit' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ]);

        $query = Dealer::with('manufacturers')->withCount('cars');

        foreach ($input['filter'] ?? [] as $field => $value) {
            if ($field === 'cars_count') {
                $query->has('cars', '=', (int) $value);
            } else {
                $query->where("dealers.{$field}", 'like', "%{$value}%");
            }
        }

        foreach ($input['sort'] ?? [] as $field => $direction) {
            if ($field === 'cars_count') {
                $query->orderBy("cars_count", $direction);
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
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate(self::VALIDATE_FIELDS);

        $manufacturersIds = $data['manufacturer_id'] ?? null;
        unset($data['manufacturer_id']);

        $dealer = Dealer::create($data);
        $dealer->manufacturers()->sync($manufacturersIds);

        return response()->json($dealer->load('manufacturers'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Dealer $dealer): JsonResponse
    {
        return response()->json($dealer->load('manufacturers')->loadCount('cars'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Dealer $dealer): JsonResponse
    {
        $data = $request->validate(self::VALIDATE_FIELDS);

        $manufacturersIds = $data['manufacturer_id'] ?? null;
        unset($data['manufacturer_id']);

        $dealer->update($data);
        $dealer->manufacturers()->sync($manufacturersIds);

        return response()->json($dealer->load('manufacturers'));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Dealer $dealer): JsonResponse
    {
        if ($dealer->cars()->exists()) {
            return response()->json([
                'message' => 'You can\'t delete entity with relations.',
            ], 409);
        }

        $dealer->delete();
        return response()->json(null, 204);
    }
}
