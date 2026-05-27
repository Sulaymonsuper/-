import { useState, useEffect } from "react";
import { Mail, Lock, User, Plus, Sun, Moon, FileText, Zap, Settings, Download, ChevronRight, LogOut, Building2, Upload as UploadIcon } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useProjects, useProject } from "../hooks/useProjects";
import { api } from "../lib/api";
import { PDFUploader } from "../components/PDFUploader";

type Screen = "login" | "register" | "dashboard" | "upload" | "project" | "systems" | "equipment" | "export";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [isDark, setIsDark] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [selectedFloor, setSelectedFloor] = useState<string>("1 этаж");

  const auth = useAuth();
  const { projects, loading: projectsLoading, createProject } = useProjects();
  const { project, loading: projectLoading, loadProject } = useProject(selectedProjectId);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    if (auth.isAuthenticated && currentScreen === "login") {
      setCurrentScreen("dashboard");
    }
  }, [auth.isAuthenticated]);

  // Login Screen
  const LoginScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setLoading(true);

      try {
        await auth.login(email, password);
        setCurrentScreen("dashboard");
      } catch (err: any) {
        setError(err.message || "Ошибка входа");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-xl shadow-lg p-8 border border-border">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center">
                <Zap className="w-12 h-12 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl font-semibold text-center mb-2">AirFlow Calculator</h1>
            <p className="text-muted-foreground text-center mb-8">Расчёт систем вентиляции</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="engineer@airflow.ru"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Пароль</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:opacity-90 transition-opacity mt-6 disabled:opacity-50"
              >
                {loading ? "Вход..." : "Войти"}
              </button>

              <div className="text-center">
                <button type="button" className="text-sm text-primary hover:underline">
                  Забыли пароль?
                </button>
              </div>

              <button
                type="button"
                onClick={() => setCurrentScreen("register")}
                className="w-full border-2 border-border text-foreground py-3 rounded-xl font-medium hover:bg-muted transition-colors"
              >
                Создать аккаунт
              </button>
            </form>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-3 rounded-xl bg-card border border-border hover:bg-muted transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Register Screen
  const RegisterScreen = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [company, setCompany] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (password !== confirmPassword) {
        setError("Пароли не совпадают");
        return;
      }

      if (password.length < 6) {
        setError("Пароль должен быть минимум 6 символов");
        return;
      }

      setLoading(true);

      try {
        await auth.register(name, email, password, company);
        setCurrentScreen("dashboard");
      } catch (err: any) {
        setError(err.message || "Ошибка регистрации");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-xl shadow-lg p-8 border border-border">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                <Zap className="w-10 h-10 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-2xl font-semibold text-center mb-2">Создать аккаунт</h1>
            <p className="text-muted-foreground text-center mb-6 text-sm">
              Начните работу с AirFlow Calculator
            </p>

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">ФИО</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Иванов Иван Иванович"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="engineer@company.ru"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Компания</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="ООО Вентиляция"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Пароль</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    placeholder="Минимум 6 символов"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Подтверждение пароля</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    placeholder="Повторите пароль"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? "Регистрация..." : "Создать аккаунт"}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("login")}
                  className="text-sm text-primary hover:underline"
                >
                  Уже есть аккаунт? Войти
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  // Dashboard Screen
  const DashboardScreen = () => {
    const [showNewProject, setShowNewProject] = useState(false);
    const [newProjectName, setNewProjectName] = useState("");
    const [creatingProject, setCreatingProject] = useState(false);

    const handleCreateProject = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newProjectName.trim()) return;

      setCreatingProject(true);
      try {
        const newProj = await createProject(newProjectName);
        setNewProjectName("");
        setShowNewProject(false);
        setSelectedProjectId(newProj.id);
        setCurrentScreen("upload");
      } catch (err) {
        console.error("Failed to create project:", err);
      } finally {
        setCreatingProject(false);
      }
    };

    return (
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="font-semibold text-lg">AirFlow</span>
              </div>
              <nav className="flex gap-6">
                <button className="text-foreground font-medium border-b-2 border-primary pb-1">
                  Мои проекты
                </button>
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  Настройки
                </button>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => {
                  auth.logout();
                  setCurrentScreen("login");
                }}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                title="Выйти"
              >
                <LogOut className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold">Мои проекты</h1>
              {auth.user && (
                <p className="text-muted-foreground mt-1">
                  {auth.user.name} • {auth.user.company || "AirFlow Calculator"}
                </p>
              )}
            </div>
            <button
              onClick={() => setShowNewProject(true)}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <Plus className="w-5 h-5" />
              Новый проект
            </button>
          </div>

          {showNewProject && (
            <div className="mb-6 bg-card rounded-xl border border-border p-6">
              <h3 className="font-semibold mb-4">Создать новый проект</h3>
              <form onSubmit={handleCreateProject} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Название проекта (например: Жилой блок А7)"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="flex-1 px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={creatingProject || !newProjectName.trim()}
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {creatingProject ? "Создание..." : "Создать"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewProject(false);
                    setNewProjectName("");
                  }}
                  className="px-6 py-2 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
                >
                  Отмена
                </button>
              </form>
            </div>
          )}

          {projectsLoading ? (
            <div className="text-center py-12 text-muted-foreground">Загрузка проектов...</div>
          ) : projects.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Нет проектов</h3>
              <p className="text-muted-foreground mb-6">Создайте свой первый проект</p>
              <button
                onClick={() => setShowNewProject(true)}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Создать проект
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj: any) => (
                <div
                  key={proj.id}
                  onClick={() => {
                    setSelectedProjectId(proj.id);
                    setCurrentScreen("project");
                  }}
                  className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{proj.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(proj.created_at).toLocaleDateString("ru-RU")}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                      Активен
                    </span>
                  </div>
                  {proj.address && (
                    <p className="text-sm text-muted-foreground">{proj.address}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    );
  };

  // PDF Upload Screen
  const UploadScreen = () => {
    const [creatingDemo, setCreatingDemo] = useState(false);

    const handleParseComplete = async (data: any) => {
      // PDF parsed and data saved to backend
      // Reload project to get the new data
      await loadProject();
      setCurrentScreen("project");
    };

    const createDemoData = async () => {
      if (!selectedProjectId) return;

      setCreatingDemo(true);
      try {
        // Create floors
        const basement = await api.createRoom(selectedProjectId, {
          floor_id: null,
          room_number: "temp",
          name: "temp",
          area: 0,
          height: 3.0,
          category: "",
          supply_rate: 0,
          exhaust_rate: 0
        });

        // Actually, let's just navigate to project and let user add manually
        setCurrentScreen("project");
      } catch (err) {
        console.error("Failed to create demo data:", err);
      } finally {
        setCreatingDemo(false);
      }
    };

    return (
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">AirFlow Calculator</span>
            </div>
            <button
              onClick={() => setCurrentScreen("dashboard")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Назад к проектам
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold mb-2">Добавить данные в проект</h1>
            <p className="text-muted-foreground">
              Загрузите PDF или добавьте данные вручную
            </p>
          </div>

          <PDFUploader projectId={selectedProjectId || undefined} onParseComplete={handleParseComplete} />

          <div className="mt-8">
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-semibold mb-4">Или добавьте данные вручную</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentScreen("project")}
                  className="flex-1 bg-primary text-primary-foreground px-6 py-4 rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  Добавить помещения вручную
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  // Project Editor Screen
  const ProjectScreen = () => {
    const [showAddFloor, setShowAddFloor] = useState(false);
    const [showAddRoom, setShowAddRoom] = useState(false);
    const [newFloorName, setNewFloorName] = useState("");
    const [newFloorNumber, setNewFloorNumber] = useState(1);
    const [newFloorHeight, setNewFloorHeight] = useState(2.7);
    const [addingFloor, setAddingFloor] = useState(false);

    const [newRoom, setNewRoom] = useState({
      room_number: "",
      name: "",
      area: "",
      height: "2.7",
      category: "",
      supply_rate: "1",
      exhaust_rate: "1",
      supply_system: "",
      exhaust_system: ""
    });
    const [addingRoom, setAddingRoom] = useState(false);

    if (!project || projectLoading) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Загрузка проекта...</p>
          </div>
        </div>
      );
    }

    const floors = project.floors || [];
    const rooms = project.rooms || [];
    const currentFloorData = floors.find((f: any) => f.name === selectedFloor) || floors[0];
    const currentFloorRooms = rooms.filter((r: any) => r.floor_id === currentFloorData?.id);

    const totalSupply = rooms.reduce((sum: number, r: any) => sum + (parseFloat(r.supply_airflow) || 0), 0);
    const totalExhaust = rooms.reduce((sum: number, r: any) => sum + (parseFloat(r.exhaust_airflow) || 0), 0);

    const handleAddFloor = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedProjectId || !newFloorName) return;

      setAddingFloor(true);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/floors/${selectedProjectId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${api.getToken()}`
          },
          body: JSON.stringify({
            name: newFloorName,
            floor_number: newFloorNumber,
            height: newFloorHeight
          })
        });

        if (response.ok) {
          await loadProject();
          setNewFloorName("");
          setNewFloorNumber(1);
          setNewFloorHeight(2.7);
          setShowAddFloor(false);
          setSelectedFloor(newFloorName);
        }
      } catch (err) {
        console.error("Failed to add floor:", err);
      } finally {
        setAddingFloor(false);
      }
    };

    const handleAddRoom = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedProjectId || !currentFloorData) return;

      setAddingRoom(true);
      try {
        await api.createRoom(selectedProjectId, {
          floor_id: currentFloorData.id,
          room_number: newRoom.room_number,
          name: newRoom.name,
          area: parseFloat(newRoom.area),
          height: parseFloat(newRoom.height),
          category: newRoom.category,
          supply_rate: parseFloat(newRoom.supply_rate),
          exhaust_rate: parseFloat(newRoom.exhaust_rate),
          supply_system: newRoom.supply_system,
          exhaust_system: newRoom.exhaust_system
        });

        await loadProject();
        setNewRoom({
          room_number: "",
          name: "",
          area: "",
          height: "2.7",
          category: "",
          supply_rate: "1",
          exhaust_rate: "1",
          supply_system: "",
          exhaust_system: ""
        });
        setShowAddRoom(false);
      } catch (err) {
        console.error("Failed to add room:", err);
      } finally {
        setAddingRoom(false);
      }
    };

    return (
      <div className="min-h-screen bg-background flex">
        <aside className="w-64 bg-card border-r border-border flex flex-col">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">AirFlow</span>
            </div>
            <h2 className="font-semibold text-sm text-muted-foreground">{project.name}</h2>
          </div>

          <div className="flex-1 p-4">
            <div className="flex items-center justify-between mb-3 px-2">
              <div className="text-xs font-semibold text-muted-foreground">ЭТАЖИ</div>
              <button
                onClick={() => setShowAddFloor(true)}
                className="text-xs text-primary hover:underline"
                title="Добавить этаж"
              >
                + Добавить
              </button>
            </div>
            {floors.length === 0 ? (
              <div className="text-sm text-muted-foreground text-center py-4">
                <p className="mb-2">Нет этажей</p>
                <button
                  onClick={() => setShowAddFloor(true)}
                  className="text-primary hover:underline text-xs"
                >
                  Добавить этаж
                </button>
              </div>
            ) : (
              floors.map((floor: any) => (
                <button
                  key={floor.id}
                  onClick={() => setSelectedFloor(floor.name)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg mb-1 transition-colors ${
                    selectedFloor === floor.name
                      ? "bg-primary text-primary-foreground font-medium"
                      : "hover:bg-muted text-foreground"
                  }`}
                >
                  {floor.name}
                </button>
              ))
            )}
          </div>

          <div className="p-4 border-t border-border space-y-2">
            <button
              onClick={() => setCurrentScreen("upload")}
              className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
            >
              <UploadIcon className="w-4 h-4" />
              Загрузить PDF
            </button>
            <button
              onClick={() => setCurrentScreen("systems")}
              className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              Системы
            </button>
            <button
              onClick={() => setCurrentScreen("dashboard")}
              className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-muted transition-colors flex items-center gap-2"
            >
              <ChevronRight className="w-4 h-4" />
              Назад
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col">
          <header className="bg-card border-b border-border p-6 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">{currentFloorData?.name || "Проект"}</h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </header>

          <div className="flex-1 p-6 overflow-auto">
            {floors.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Создайте первый этаж</h3>
                <p className="text-muted-foreground mb-6">Добавьте этаж, чтобы начать работу с проектом</p>
                <button
                  onClick={() => setShowAddFloor(true)}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Добавить этаж
                </button>
              </div>
            ) : currentFloorRooms.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Нет помещений на этаже</h3>
                <p className="text-muted-foreground mb-6">Добавьте помещения вручную</p>
                <button
                  onClick={() => setShowAddRoom(true)}
                  className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Добавить помещение
                </button>
              </div>
            ) : (
              <>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50 border-b border-border">
                        <tr>
                          <th className="text-left px-4 py-3 font-semibold">№</th>
                          <th className="text-left px-4 py-3 font-semibold">Наименование</th>
                          <th className="text-left px-4 py-3 font-semibold">Площадь, м²</th>
                          <th className="text-left px-4 py-3 font-semibold">Высота, м</th>
                          <th className="text-left px-4 py-3 font-semibold">Объём, м³</th>
                          <th className="text-left px-4 py-3 font-semibold">Кратн. П</th>
                          <th className="text-left px-4 py-3 font-semibold">Кратн. В</th>
                          <th className="text-left px-4 py-3 font-semibold">Приток, м³/ч</th>
                          <th className="text-left px-4 py-3 font-semibold">Вытяжка, м³/ч</th>
                          <th className="text-left px-4 py-3 font-semibold">Система П</th>
                          <th className="text-left px-4 py-3 font-semibold">Система В</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentFloorRooms.map((room: any, index: number) => (
                          <tr
                            key={room.id}
                            className={`border-b border-border hover:bg-muted/30 transition-colors ${
                              index % 2 === 0 ? "bg-background" : "bg-muted/20"
                            }`}
                          >
                            <td className="px-4 py-3 font-medium">{room.room_number}</td>
                            <td className="px-4 py-3">{room.name}</td>
                            <td className="px-4 py-3 text-muted-foreground">{parseFloat(room.area).toFixed(1)}</td>
                            <td className="px-4 py-3 text-muted-foreground">{parseFloat(room.height).toFixed(1)}</td>
                            <td className="px-4 py-3 text-muted-foreground">{parseFloat(room.volume).toFixed(1)}</td>
                            <td className="px-4 py-3 text-muted-foreground">{parseFloat(room.supply_rate).toFixed(1)}</td>
                            <td className="px-4 py-3 text-muted-foreground">{parseFloat(room.exhaust_rate).toFixed(1)}</td>
                            <td className="px-4 py-3 font-medium text-primary">{room.supply_airflow || 0}</td>
                            <td className="px-4 py-3 font-medium text-primary">{room.exhaust_airflow || 0}</td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 bg-accent text-accent-foreground rounded text-xs font-medium">
                                {room.supply_system || "-"}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs font-medium">
                                {room.exhaust_system || "-"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 border-t border-border flex gap-4">
                    <button
                      onClick={() => setShowAddRoom(true)}
                      className="text-primary flex items-center gap-2 hover:underline text-sm font-medium"
                    >
                      <Plus className="w-4 h-4" />
                      Добавить помещение
                    </button>
                  </div>
                </div>

                <div className="mt-6 bg-card rounded-xl border border-border p-6">
                  <h3 className="font-semibold mb-4">Сводка</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Общий приток</div>
                      <div className="text-2xl font-semibold text-primary">{Math.round(totalSupply).toLocaleString()} м³/ч</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Общая вытяжка</div>
                      <div className="text-2xl font-semibold text-primary">{Math.round(totalExhaust).toLocaleString()} м³/ч</div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>

        {/* Modal: Add Floor */}
        {showAddFloor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
            <div className="bg-card rounded-xl border border-border p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold mb-4">Добавить этаж</h3>
              <form onSubmit={handleAddFloor} className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Название</label>
                  <input
                    type="text"
                    placeholder="1 этаж"
                    value={newFloorName}
                    onChange={(e) => setNewFloorName(e.target.value)}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Номер этажа</label>
                  <input
                    type="number"
                    placeholder="1"
                    value={newFloorNumber}
                    onChange={(e) => setNewFloorNumber(parseInt(e.target.value))}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Высота, м</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="2.7"
                    value={newFloorHeight}
                    onChange={(e) => setNewFloorHeight(parseFloat(e.target.value))}
                    className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={addingFloor}
                    className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {addingFloor ? "Создание..." : "Создать"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddFloor(false)}
                    className="flex-1 border border-border py-2 rounded-lg font-medium hover:bg-muted transition-colors"
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Add Room */}
        {showAddRoom && currentFloorData && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50 overflow-auto">
            <div className="bg-card rounded-xl border border-border p-6 max-w-2xl w-full my-8">
              <h3 className="text-lg font-semibold mb-4">Добавить помещение на {currentFloorData.name}</h3>
              <form onSubmit={handleAddRoom} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Номер помещения</label>
                    <input
                      type="text"
                      placeholder="1.01"
                      value={newRoom.room_number}
                      onChange={(e) => setNewRoom({ ...newRoom, room_number: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Наименование</label>
                    <input
                      type="text"
                      placeholder="Вестибюль"
                      value={newRoom.name}
                      onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Площадь, м²</label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="45.2"
                      value={newRoom.area}
                      onChange={(e) => setNewRoom({ ...newRoom, area: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Высота, м</label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="2.7"
                      value={newRoom.height}
                      onChange={(e) => setNewRoom({ ...newRoom, height: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Категория</label>
                    <input
                      type="text"
                      placeholder="В3"
                      value={newRoom.category}
                      onChange={(e) => setNewRoom({ ...newRoom, category: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Кратность притока</label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="1"
                      value={newRoom.supply_rate}
                      onChange={(e) => setNewRoom({ ...newRoom, supply_rate: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Кратность вытяжки</label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="1"
                      value={newRoom.exhaust_rate}
                      onChange={(e) => setNewRoom({ ...newRoom, exhaust_rate: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Приточная система</label>
                    <input
                      type="text"
                      placeholder="П1моп"
                      value={newRoom.supply_system}
                      onChange={(e) => setNewRoom({ ...newRoom, supply_system: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Вытяжная система</label>
                    <input
                      type="text"
                      placeholder="В1моп"
                      value={newRoom.exhaust_system}
                      onChange={(e) => setNewRoom({ ...newRoom, exhaust_system: e.target.value })}
                      className="w-full px-4 py-2 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={addingRoom}
                    className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {addingRoom ? "Добавление..." : "Добавить"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddRoom(false)}
                    className="flex-1 border border-border py-2 rounded-lg font-medium hover:bg-muted transition-colors"
                  >
                    Отмена
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Ventilation Systems Screen
  const SystemsScreen = () => {
    const [systems, setSystems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      if (selectedProjectId) {
        loadSystems();
      }
    }, [selectedProjectId]);

    const loadSystems = async () => {
      if (!selectedProjectId) return;

      setLoading(true);
      try {
        const response = await api.getSystems(selectedProjectId);
        setSystems(response.systems || []);
      } catch (err) {
        console.error("Failed to load systems:", err);
      } finally {
        setLoading(false);
      }
    };

    if (loading) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Загрузка систем...</p>
          </div>
        </div>
      );
    }

    return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">AirFlow</span>
            </div>
            <h1 className="text-xl font-semibold">Системы вентиляции</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentScreen("project")}
              className="px-4 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
            >
              Назад к проекту
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {systems.length === 0 ? (
          <div className="text-center py-12">
            <Settings className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Нет систем вентиляции</h3>
            <p className="text-muted-foreground mb-6">
              Системы формируются автоматически на основе помещений проекта
            </p>
            <button
              onClick={() => setCurrentScreen("project")}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium"
            >
              Перейти к проекту
            </button>
          </div>
        ) : (
          <>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="text-left px-6 py-4 font-semibold">Система</th>
                    <th className="text-left px-6 py-4 font-semibold">Тип</th>
                    <th className="text-left px-6 py-4 font-semibold">Расход, м³/ч</th>
                    <th className="text-left px-6 py-4 font-semibold">С запасом, м³/ч</th>
                    <th className="text-left px-6 py-4 font-semibold">Зона</th>
                    <th className="text-left px-6 py-4 font-semibold"></th>
                  </tr>
                </thead>
                <tbody>
                  {systems.map((system: any, index: number) => (
                    <tr
                      key={system.id}
                      className={`border-b border-border hover:bg-muted/30 transition-colors ${
                        index % 2 === 0 ? "bg-background" : "bg-muted/20"
                      }`}
                    >
                      <td className="px-6 py-4">
                        <span className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold">
                          {system.name}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          system.type === "supply"
                            ? "bg-chart-2/10 text-chart-2"
                            : "bg-chart-3/10 text-chart-3"
                        }`}>
                          {system.type === "supply" ? "Приток" : "Вытяжка"}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-primary text-lg">
                        {Math.round(system.total_flow).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 font-medium">
                        {Math.round(system.flow_with_reserve || 0).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{system.zone || "—"}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setCurrentScreen("equipment")}
                          className="text-primary hover:underline text-sm font-medium"
                        >
                          Оборудование
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() => setCurrentScreen("export")}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Download className="w-5 h-5" />
                Экспорт отчёта
              </button>
            </div>
          </>
        )}
      </main>
    </div>
    );
  };

  // Equipment Selection Screen
  const EquipmentScreen = () => (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">AirFlow</span>
            </div>
            <h1 className="text-xl font-semibold">Подбор оборудования</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentScreen("systems")}
              className="px-4 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
            >
              Назад к системам
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-card rounded-xl border border-border p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Система П1моп</h2>
            <span className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold">
              3 240 м³/ч
            </span>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-sm font-semibold mb-3 block">Тип вентилятора</label>
              <select className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Канальный</option>
                <option>Каркасный</option>
                <option>Крышный</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold mb-3 block">Секция нагрева</label>
              <select className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Водяной калорифер</option>
                <option>Электрический нагреватель</option>
                <option>Не требуется</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold mb-3 block">Шумоглушитель</label>
              <select className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option>ГТП 1-8 (500×500×1000)</option>
                <option>ГТП 1-8 (500×500×1500)</option>
                <option>ГТП 1-8 (600×600×1000)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold mb-3 block">Фильтр</label>
              <select className="w-full px-4 py-3 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option>G4 (грубая очистка)</option>
                <option>F7 (тонкая очистка)</option>
                <option>H13 (HEPA)</option>
              </select>
            </div>

            <button className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
              Рассчитать потери давления
            </button>

            <div className="bg-accent/50 border border-accent-foreground/20 rounded-xl p-6 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium">Общие потери давления</span>
                <span className="text-3xl font-bold text-primary">245 Па</span>
              </div>
              <div className="mt-4 pt-4 border-t border-accent-foreground/20 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Вентилятор</span>
                  <span className="font-medium">120 Па</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Фильтр</span>
                  <span className="font-medium">45 Па</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Шумоглушитель</span>
                  <span className="font-medium">50 Па</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Нагреватель</span>
                  <span className="font-medium">30 Па</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  // Export Screen
  const ExportScreen = () => {
    const [exporting, setExporting] = useState(false);

    const handleExportExcel = async () => {
      if (!selectedProjectId) return;

      setExporting(true);
      try {
        await api.downloadExcel(selectedProjectId);
      } catch (err) {
        console.error("Export failed:", err);
      } finally {
        setExporting(false);
      }
    };

    const handleExportPDF = async () => {
      if (!selectedProjectId) return;

      setExporting(true);
      try {
        await api.downloadPDF(selectedProjectId);
      } catch (err) {
        console.error("Export failed:", err);
      } finally {
        setExporting(false);
      }
    };

    return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-semibold text-lg">AirFlow</span>
            </div>
            <h1 className="text-xl font-semibold">Экспорт отчёта</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentScreen("systems")}
              className="px-4 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
            >
              Назад
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-6">Формат экспорта</h2>
            <div className="space-y-4">
              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="w-full bg-card border-2 border-primary rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition-all disabled:opacity-50"
              >
                <div className="w-14 h-14 bg-destructive/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-7 h-7 text-destructive" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold mb-1">Экспорт в PDF</div>
                  <div className="text-sm text-muted-foreground">Полный отчёт с расчётами</div>
                </div>
                <Download className="w-5 h-5 text-muted-foreground" />
              </button>

              <button
                onClick={handleExportExcel}
                disabled={exporting}
                className="w-full bg-card border-2 border-border hover:border-primary rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition-all disabled:opacity-50"
              >
                <div className="w-14 h-14 bg-chart-2/10 rounded-xl flex items-center justify-center">
                  <FileText className="w-7 h-7 text-chart-2" />
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold mb-1">Экспорт в Excel</div>
                  <div className="text-sm text-muted-foreground">Таблицы для редактирования</div>
                </div>
                <Download className="w-5 h-5 text-muted-foreground" />
              </button>

              {exporting && (
                <div className="p-4 bg-accent/50 rounded-lg text-center">
                  <p className="text-sm font-medium">Подготовка файла...</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-6">Предпросмотр отчёта</h2>
            <div className="bg-card rounded-xl border border-border p-8 shadow-lg">
              <div className="aspect-[1/1.4] bg-background border border-border rounded-lg p-6 overflow-hidden">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="font-bold text-sm">AirFlow Calculator</span>
                </div>

                <h3 className="text-xl font-bold mb-2">Расчёт систем вентиляции</h3>
                <p className="text-sm text-muted-foreground mb-4">{selectedProject?.name || "Жилой блок А7"}</p>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Дата расчёта</span>
                    <span className="font-medium">27.05.2026</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Инженер</span>
                    <span className="font-medium">Иванов И.П.</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Систем вентиляции</span>
                    <span className="font-medium">3</span>
                  </div>
                </div>

                <div className="mt-6 bg-muted/30 rounded-lg p-4">
                  <div className="text-xs font-semibold mb-2">Сводка</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Общий приток</span>
                      <span className="font-semibold text-primary">18 450 м³/ч</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Общая вытяжка</span>
                      <span className="font-semibold text-primary">22 100 м³/ч</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    );
  };

  const screens = {
    login: <LoginScreen />,
    register: <RegisterScreen />,
    dashboard: <DashboardScreen />,
    upload: <UploadScreen />,
    project: <ProjectScreen />,
    systems: <SystemsScreen />,
    equipment: <EquipmentScreen />,
    export: <ExportScreen />
  };

  return screens[currentScreen];
}
