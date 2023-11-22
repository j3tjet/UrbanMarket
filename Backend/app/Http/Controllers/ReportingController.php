<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Models\SelectionDetail;
use Illuminate\Support\Facades\DB;
use Error;

class ReportingController extends Controller
{
    public function index()
    {
        return view('reporting.index');
    }

    public function getEconomicReport(Request $request)
    {
        $typeReport = $request['typeReport'];
        $year = $request['year'];
        $res = [];
        try {
            $data = $typeReport == 'month'
                ? $this->getEconomicReportForMonth($year)
                : $this->getEconomicReportForYear();
            $res = ['success' => true, 'data' => $data, 'total'=> $this->getTotal($data)];
        } catch (Error $e) {
            $res = ['success' => false, 'error' => $e];
        }
        return $res;
    }
    private function getTotal($data)
    {
        $total = 0;
        foreach($data as $d){
            $total += $d['total'];
        }
        return $total;
    }

    private function getEconomicReportForYear()
    {
        $report =  Order::join('selection_details', 'orders.id', '=', 'selection_details.order_id')
            ->select(DB::raw('YEAR(orders.created_at) as year'), DB::raw('SUM(subtotal) as total'))
            ->groupBy(DB::raw('YEAR(orders.created_at)'))
            ->orderBy(DB::raw('YEAR(orders.created_at)'))
            ->get();
        return $report;
    }
    private function getEconomicReportForMonth($year)
    {
        $report =  Order::join('selection_details', 'orders.id', '=', 'selection_details.order_id')
            ->select(DB::raw('MONTH(orders.created_at) as month'), DB::raw('SUM(subtotal) as total'))
            ->where(DB::raw('YEAR(orders.created_at)'), $year)
            ->groupBy(DB::raw('MONTH(orders.created_at)'))
            ->orderBy(DB::raw('MONTH(orders.created_at)'))
            ->get();
        return $report;
    }
    public function getOrdersYears()
    {
        try {
            $years = Order::select(DB::raw('YEAR(orders.created_at) as year'))
                ->groupBy(DB::raw('YEAR(orders.created_at)'))
                ->orderBy(DB::raw('YEAR(orders.created_at)'))
                ->get();
            return response()->json(['success'=>true,'data' => $years]);
        } catch (Error $e) {
            return response()->json(['success' => false,'error' => $e]);
        }
    }
}
