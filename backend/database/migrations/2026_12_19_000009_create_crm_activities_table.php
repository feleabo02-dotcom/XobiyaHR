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
        Schema::create('crm_activities', function (Builder $table): void {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('lead_id')->constrained('crm_leads')->onDelete('cascade');
            $table->string('activity_type', 50); // 'call', 'meeting', 'email', 'note'
            $table->string('summary', 255);
            $table->text('description')->nullable();
            $table->enum('status', ['planned', 'completed', 'cancelled'])->default('planned');
            $table->datetime('scheduled_start')->nullable();
            $table->datetime('scheduled_end')->nullable();
            $table->datetime('completed_at')->nullable();
            $table->boolean('is_all_day')->default(false);
            $table->string('location', 255)->nullable();
            $table->string('attendees', 500)->nullable();
            $table->string('reminder', 50)->nullable();
            $table->boolean('is_private')->default(false);
            $table->timestamps();

            $table->index('lead_id');
            $table->index('activity_type');
            $table->index('status');
            $table->index('scheduled_start');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_activities');
    }
};