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
        Schema::create('crm_leads', function (Builder $table): void {
            $table->id();
            $table->foreignId('company_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained('users')->onDelete('set null');
            $table->foreignId('team_id')->constrained('crm_teams')->onDelete('set null');
            $table->foreignId('partner_id')->constrained('res_partners')->onDelete('cascade');
            $table->string('name', 200);
            $table->string('type', 50)->default('lead'); // 'lead' | 'opportunity'
            $table->enum('status', ['new', 'qualified', 'converted', 'lost'])->default('new');
            $table->foreignId('stage_id')->constrained('crm_stages')->onDelete('set null');
            $table->decimal('expected_revenue', 15, 2)->default(0);
            $table->decimal('prorated_revenue', 15, 2)->default(0);
            $table->decimal('recurring_revenue', 15, 2)->default(0);
            $table->foreignId('recurring_plan_id')->constrained('crm_recurring_plans')->onDelete('set null');
            $table->integer('probability')->default(0); // 0-100
            $table->integer('automated_probability')->default(0);
            $table->boolean('is_automated_probability')->default(false);
            $table->enum('won_status', ['pending', 'won', 'lost'])->default('pending');
            $table->foreignId('lost_reason_id')->constrained('crm_lost_reasons')->onDelete('set null');
            $table->string('priority', 50)->default('normal');
            $table->string('source', 100)->nullable(); // UTM source, etc.
            $table->string('medium', 100)->nullable();
            $table->string('campaign', 100)->nullable();
            $table->string('referrer', 255)->nullable();
            $table->string('phone', 50)->nullable();
            $table->string('email', 200)->nullable();
            $table->boolean('phone_state')->default('normal');
            $table->boolean('email_state')->default('normal');
            $table->text('description')->nullable();
            $table->string('contact_name', 150)->nullable();
            $table->string('function', 100)->nullable();
            $table->string('website', 200)->nullable();
            $table->string('lang_id', 50)->nullable();
            $table->string('address_line1', 300)->nullable();
            $table->string('address_line2', 300)->nullable();
            $table->string('city', 100)->nullable();
            $table->string('state_region', 100)->nullable();
            $table->string('postal_code', 20)->nullable();
            $table->string('country', 100)->default('Ethiopia');
            $table->integer('day_open')->default(0);
            $table->integer('day_close')->default(0);
            $table->date('date_open')->nullable();
            $table->date('date_closed')->nullable();
            $table->date('date_conversion')->nullable();
            $table->date('date_deadline')->nullable();
            $table->boolean('active')->default(true);
            $table->timestamps();

            $table->index('company_id');
            $table->index('user_id');
            $table->index('team_id');
            $table->index('stage_id');
            $table->index('partner_id');
            $table->index('type');
            $table->index('status');
            $table->index('probability');
            $table->index('source');
            $table->index('active');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('crm_leads');
    }
};