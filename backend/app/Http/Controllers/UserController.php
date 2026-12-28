<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\ListUserRequest;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Support\ListQuery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index(ListUserRequest $request): AnonymousResourceCollection
    {
        $query = User::query();

        $allowedFilters = [
            'name' => 'users.name',
            'email' => 'users.email',
        ];

        $allowedSorts = ['id', 'name', 'email', 'created_at'];

        $listQuery = new ListQuery($query, $request, $allowedFilters, $allowedSorts);
        $paginator = $listQuery->apply();

        return UserResource::collection($paginator);
    }

    public function store(StoreUserRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $validated['password'] = Hash::make($validated['password']);

        $user = User::create($validated);

        return (new UserResource($user))->response()->setStatusCode(201);
    }

    public function show(User $user): UserResource
    {
        return new UserResource($user);
    }

    public function update(UpdateUserRequest $request, User $user): UserResource
    {
        $validated = $request->validated();
        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return new UserResource($user);
    }

    public function destroy(User $user): JsonResponse
    {
        if ($user->id === auth()->id()) {
            return response()->json(['message' => __('backend.error.cannot_delete_self')], 403);
        }

        $user->delete();

        return response()->json(null, 204);
    }
}
