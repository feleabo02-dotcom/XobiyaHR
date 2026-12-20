<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('crm_teams', function (Builder $table): void {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->string('name', 150);
            $table->string('alias_name', 50)->nullable();
            $table->boolean('use_leads')->default(true);
            $table->boolean('use_opportunities')->default(true);
            $table->integer('assignment_max')->default(30);
            $table->string('assignment_domain')->nullable();
            $table->string('assignment_domain_preferred')->nullable();
            $table->boolean('assignment_optout')->default(false);
            $table->boolean('assignment_enabled')->default(true);
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index('company_id');
            $table->index('use_leads');
            $table->index('use_opportunities');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_teams');
    }
};