<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;

class ReportingController extends Controller
{
    public function index()
    {
        return view('reporting.index');
    }

    public function getSalesReport($startDate, $endDate)
    {
        $sales = Order::with('selectionDetails.product', 'user')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->get();
        return response()->json($sales);
    }

    public function getInventoryReport($startDate, $endDate)
    {
        $inventories = Product::with(['inventories', 'selectionDetails.order' => function ($query) use ($startDate, $endDate) {
            $query->where('payment_status', 1)
                ->whereBetween('created_at', [$startDate, $endDate]);
        }])->get();
        return response()->json($inventories);
    }

    public function getUserReport($startDate, $endDate)
    {
        $users = User::with(['orders' => function ($query) use ($startDate, $endDate) {
            $query->where('payment_status', 1)
                ->whereBetween('created_at', [$startDate, $endDate]);
        }])->get();
        return response()->json($users);
    }
}
