<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\User;
use App\Models\SelectionDetail;
use Illuminate\Database\QueryException;

class ReportingController extends Controller
{
    public function index()
    {
        return view('reporting.index');
    }

    public function getSalesReport($startDate, $endDate)
    {
        $sales = SelectionDetail::with(['product', 'order', 'order.user'])->whereHas(
            'order',
            function ($query) use ($startDate, $endDate) {
                $query->where('payment_status', 1)
                    ->whereBetween('created_at', [$startDate, $endDate]);
            }
        )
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

    public function getUserRegisterReport()
    {
        $users = User::where('is_admin', 0)->get();
        return response()->json($users);
    }

    public function destroyUserRegistred($id)
{
    try {
        $user = User::withTrashed()->find($id);
        if ($user) {
            $user->delete();
            return response()->json(['message' => 'Usuario eliminado exitosamente']);
        } else {
            return response()->json(['message' => 'Usuario no encontrado']);
        }
    } catch (QueryException $e) {
        return response()->json(['message' => $e->getMessage()]);
    }
}
}
