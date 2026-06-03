import Link from "next/link";
import { BookOpen, LayoutDashboard, Code2 } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center">
        <div className="inline-flex items-center justify-center h-16 w-16 bg-blue-600 rounded-2xl mb-6">
          <Code2 className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">TechSolutions</h1>
        <p className="text-gray-500 mb-10 text-lg">
          Sistema de gestión de cursos tecnológicos
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/courses"
            className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left"
          >
            <div className="bg-blue-50 p-3 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Catálogo de Cursos</p>
              <p className="text-sm text-gray-500">/courses</p>
            </div>
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left"
          >
            <div className="bg-purple-50 p-3 rounded-lg">
              <LayoutDashboard className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Dashboard</p>
              <p className="text-sm text-gray-500">/dashboard</p>
            </div>
          </Link>
        </div>
        <div className="mt-8 p-4 bg-white rounded-xl border border-gray-100 text-left">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">API Routes</p>
          <div className="space-y-1">
            <p className="text-sm font-mono text-gray-700"><span className="text-green-600 font-semibold">GET</span>  /api/courses</p>
            <p className="text-sm font-mono text-gray-700"><span className="text-blue-600 font-semibold">POST</span> /api/courses</p>
          </div>
        </div>
      </div>
    </main>
  );
}
