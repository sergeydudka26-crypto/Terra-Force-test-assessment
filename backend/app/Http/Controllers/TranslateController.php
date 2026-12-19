<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\TranslateRequest;
use App\Http\Resources\TranslateResource;
use App\Models\Translate;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TranslateController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return TranslateResource::collection(Translate::paginate());
    }

    public function store(TranslateRequest $request): TranslateResource
    {
        return new TranslateResource(Translate::create($request->validated()));
    }

    public function show(Translate $translate): TranslateResource
    {
        return new TranslateResource($translate);
    }

    public function update(TranslateRequest $request, Translate $translate): TranslateResource
    {
        $translate->update($request->validated());

        return new TranslateResource($translate);
    }

    public function destroy(Translate $translate): JsonResponse
    {
        $translate->delete();

        return response()->json(null, 204);
    }
}
