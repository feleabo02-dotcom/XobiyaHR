<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\BaseApiController;
use App\Models\Report;
use App\Models\Sale;
use App\Models\Purchase;
use App\Models\Invoice;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class ReportController extends BaseApiController
{
    public function index(Request $request)
    {
        $query = Report::query();

        // Filtering
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('generated_at', [$request->start_date, $request->end_date]);
        }

        $perPage = $request->filled('per_page') ? $request->per_page : 15;
        $reports = $query->paginate($perPage);

        return $this->successResponse($reports);
    }

    public function salesReport(Request $request)
    {
        $startDate = $request->filled('start_date') ? $request->start_date : now()->subMonth()->startOfMonth();
        $endDate = $request->filled('end_date') ? $request->end_date : now()->endOfMonth();

        $sales = Sale::whereBetween('date', [$startDate, $endDate])
            ->with(['contact'])
            ->get();

        $totalSales = $sales->sum('total');
        $totalItems = $sales->sum('items.quantity');

        return $this->successResponse([
            'period' => [
                'start_date' => $startDate,
                'end_date' => $endDate,
            ],
            'summary' => [
                'total_sales' => $totalSales,
                'total_items_sold' => $totalItems,
                'number_of_transactions' => $sales->count(),
            ],
            'sales' => $sales,
        ]);
    }

    public function purchaseReport(Request $request)
    {
        $startDate = $request->filled('start_date') ? $request->start_date : now()->subMonth()->startOfMonth();
        $endDate = $request->filled('end_date') ? $request->end_date : now()->endOfMonth();

        $purchases = Purchase::whereBetween('date', [$startDate, $endDate])
            ->with(['supplier'])
            ->get();

        $totalPurchases = $purchases->sum('total');

        return $this->successResponse([
            'period' => [
                'start_date' => $startDate,
                'end_date' => $endDate,
            ],
            'summary' => [
                'total_purchases' => $totalPurchases,
                'number_of_transactions' => $purchases->count(),
            ],
            'purchases' => $purchases,
        ]);
    }

    public function invoiceReport(Request $request)
    {
        $startDate = $request->filled('start_date') ? $request->start_date : now()->subMonth()->startOfMonth();
        $endDate = $request->filled('end_date') ? $request->end_date : now()->endOfMonth();

        $invoices = Invoice::whereBetween('date', [$startDate, $endDate])
            ->with(['contact'])
            ->get();

        $totalInvoices = $invoices->count();
        $totalAmount = $invoices->sum('total');
        $paidAmount = $invoices->where('payment_status', 'paid')->sum('total');
        $outstanding = $invoices->where('payment_status', '!=', 'paid')->sum('total');

        return $this->successResponse([
            'period' => [
                'start_date' => $startDate,
                'end_date' => $endDate,
            ],
            'summary' => [
                'total_invoices' => $totalInvoices,
                'total_amount' => $totalAmount,
                'paid_amount' => $paidAmount,
                'outstanding' => $outstanding,
            ],
            'invoices' => $invoices,
        ]);
    }

    public function financialSummary(Request $request)
    {
        $startDate = $request->filled('start_date') ? $request->start_date : now()->subMonth()->startOfMonth();
        $endDate = $request->filled('end_date') ? $request->end_date : now()->endOfMonth();

        $totalSales = Sale::whereBetween('date', [$startDate, $endDate])->sum('total');
        $totalPurchases = Purchase::whereBetween('date', [$startDate, $endDate])->sum('total');
        $totalInvoices = Invoice::whereBetween('date', [$startDate, $endDate])->count();
        $totalInvoiceValue = Invoice::whereBetween('date', [$startDate, $endDate])->sum('total');
        $paidInvoices = Invoice::whereBetween('date', [$startDate, $endDate])
            ->where('payment_status', 'paid')
            ->sum('total');
        $outstandingInvoices = Invoice::whereBetween('date', [$startDate, $endDate])
            ->where('payment_status', '!=', 'paid')
            ->sum('total');

        return $this->successResponse([
            'period' => [
                'start_date' => $startDate,
                'end_date' => $endDate,
            ],
            'summary' => [
                'net_profit' => $totalSales - $totalPurchases,
                'total_sales' => $totalSales,
                'total_purchases' => $totalPurchases,
                'total_invoices' => $totalInvoices,
                'total_invoice_value' => $totalInvoiceValue,
                'paid_invoices' => $paidInvoices,
                'outstanding_invoices' => $outstandingInvoices,
            ],
        ]);
    }
}