<?php

namespace App\Providers;

use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Listeners\SendEmailVerificationNotification;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

// Importer tes events et listeners personnalisés
use App\Events\UserRegistered;
use App\Listeners\SendWelcomeEmail;
use App\Events\ProjectCreated;
use App\Listeners\NotifyOnProjectCreation;

class EventServiceProvider extends ServiceProvider
{
    /**
     * The event to listener mappings for the application.
     *
     * @var array<class-string, array<int, class-string>>
     */
    protected $listen = [
        // Event Laravel par défaut
        Registered::class => [
            SendEmailVerificationNotification::class,
        ],

        // Tes events personnalisés
        UserRegistered::class => [
            SendWelcomeEmail::class,
        ],
        ProjectCreated::class => [
            NotifyOnProjectCreation::class,
        ],
    ];

    /**
     * Register any events for your application.
     */
    public function boot(): void
    {
        //
    }

    /**
     * Determine if events and listeners should be automatically discovered.
     */
    public function shouldDiscoverEvents(): bool
    {
        return false;
    }
}
