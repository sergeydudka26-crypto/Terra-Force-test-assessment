<?php

declare(strict_types=1);

namespace App\Enums;

enum Language: string
{
    case En = 'en';
    case Uk = 'uk';
    case Es = 'es';
    case Fr = 'fr';
    case De = 'de';

    public function column(): string
    {
        return match ($this) {
            self::En => 'english',
            self::Uk => 'ukrainian',
            self::Es => 'spain',
            self::Fr => 'french',
            self::De => 'german',
        };
    }

    public static function fromAcceptLanguage(string $acceptLanguage): self
    {
        $tags = array_map(
            fn (string $tag): string => strtolower(trim(explode(';', $tag)[0])),
            explode(',', $acceptLanguage)
        );

        foreach ($tags as $tag) {
            $subtag = strtolower(strtok($tag, '-'));
            foreach (self::cases() as $language) {
                if ($subtag === $language->value) {
                    return $language;
                }
            }
        }

        return self::En;
    }
}
