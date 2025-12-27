<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProfessorController extends Controller
{
    public function index(Request $request)
    {
        // Return only courses belonging to the authenticated professor
        return Course::where('professor_id', $request->user()->id)
            ->with(['module', 'group'])
            ->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'description' => 'nullable|string',
            'type' => 'required|in:cours,td,tp',
            'module_id' => 'required|exists:modules,id',
            'group_id' => 'nullable|exists:groups,id',
            'file' => 'required|file|max:20480', // Max 20MB
        ]);

        $path = $request->file('file')->store('courses', 'public');

        $course = Course::create([
            'title' => $request->title,
            'description' => $request->description,
            'type' => $request->type,
            'file_path' => $path,
            'professor_id' => $request->user()->id,
            'module_id' => $request->module_id,
            'group_id' => $request->group_id,
        ]);

        return response()->json($course, 201);
    }

    public function destroy(Request $request, $id)
    {
        $course = Course::where('id', $id)->where('professor_id', $request->user()->id)->firstOrFail();

        // Delete file from storage
        Storage::disk('public')->delete($course->file_path);

        $course->delete();
        return response()->json(['message' => 'Cours supprimé']);
    }
}
