<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Enums\Language;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    public function handle(Request $request, Closure $next): Response
    {
        $acceptLanguage = (string) $request->header('Accept-Language');

        if ($acceptLanguage !== '') {
            app()->setLocale(Language::fromAcceptLanguage($acceptLanguage)->value);
        } else {
            app()->setLocale(Language::En->value);
        }

        return $next($request);
    }
}
