<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Major;
use App\Models\Group;
use App\Models\Module;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    // --- Professors ---
    public function indexProfessors()
    {
        return User::where('role', 'professor')->get();
    }

    public function storeProfessor(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'professor',
        ]);

        return response()->json($user, 201);
    }

    public function updateProfessor(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $request->validate([
            'name' => 'string',
            'email' => 'email|unique:users,email,' . $id,
        ]);

        $user->update($request->only(['name', 'email']));
        if ($request->filled('password')) {
            $user->update(['password' => Hash::make($request->password)]);
        }

        return response()->json($user);
    }

    public function destroyProfessor($id)
    {
        User::findOrFail($id)->delete();
        return response()->json(['message' => 'Professeur supprimé']);
    }

    // --- Majors (Filières) ---
    public function indexMajors()
    {
        return Major::with(['groups', 'modules'])->get();
    }

    public function storeMajor(Request $request)
    {
        $request->validate(['name' => 'required|string']);
        $major = Major::create($request->all());
        return response()->json($major, 201);
    }

    public function destroyMajor($id)
    {
        Major::findOrFail($id)->delete();
        return response()->json(['message' => 'Filière supprimée']);
    }

    // --- Groups ---
    public function indexGroups()
    {
        return Group::with('major')->get();
    }

    public function storeGroup(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'major_id' => 'required|exists:majors,id',
        ]);
        $group = Group::create($request->all());
        return response()->json($group, 201);
    }

    public function destroyGroup($id)
    {
        Group::findOrFail($id)->delete();
        return response()->json(['message' => 'Groupe supprimé']);
    }

    // --- Modules ---
    public function indexModules()
    {
        return Module::with('major')->get();
    }

    public function storeModule(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'major_id' => 'required|exists:majors,id',
        ]);
        $module = Module::create($request->all());
        return response()->json($module, 201);
    }

    public function destroyModule($id)
    {
        Module::findOrFail($id)->delete();
        return response()->json(['message' => 'Module supprimé']);
    }

    // --- Courses (Validation) ---
    public function allCourses()
    {
        return Course::with(['professor', 'module', 'group'])->get();
    }
}
