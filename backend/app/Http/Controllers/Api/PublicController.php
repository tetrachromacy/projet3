<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function index(Request $request)
    {
        $query = \App\Models\Course::with(['professor', 'module', 'group']);

        if ($request->has('major_id')) {
            $majorId = $request->major_id;
            $query->whereHas('module', function ($q) use ($majorId) {
                $q->where('major_id', $majorId);
            });
        }

        if ($request->has('module_id')) {
            $query->where('module_id', $request->module_id);
        }

        if ($request->has('group_id')) {
            $query->where('group_id', $request->group_id);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        return response()->json($query->latest()->get());
    }

    public function majors()
    {
        return response()->json(\App\Models\Major::all());
    }

    public function modules(Request $request)
    {
        $query = \App\Models\Module::query();
        if ($request->has('major_id')) {
            $query->where('major_id', $request->major_id);
        }
        return response()->json($query->get());
    }

    public function groups(Request $request)
    {
        $query = \App\Models\Group::query();
        if ($request->has('major_id')) {
            $query->where('major_id', $request->major_id);
        }
        return response()->json($query->get());
    }
}
