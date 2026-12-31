import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Menu,
  X,
  Home,
  Building2,
  CheckSquare,
  Briefcase,
  Users,
  Settings,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  Target,
  TrendingUp,
  Calendar,
  ArrowRight,
  Shield,
  Globe,
  AlertCircle
} from "lucide-react";

// Planning data is private: it is loaded from the database only after sign-in,
// where access rules limit it to team members. Never ship it in the page code.
type PlanOrganization = {
  id: number;
  name: string;
  owner: string;
  type: string;
  status: string;
  brands: { name: string; tasks: string[] }[];
};

const fetchPlanOrganizations = async (): Promise<PlanOrganization[]> => {
  const [companiesRes, brandsRes, tasksRes] = await Promise.all([
    supabase.from("companies").select("id, name, focus_area, description, organizations(name)").order("created_at"),
    supabase.from("brands").select("id, company_id, name").order("created_at"),
    supabase.from("tasks").select("title, status, company_id, brand_id").order("created_at"),
  ]);
  const failed = companiesRes.error || brandsRes.error || tasksRes.error;
  if (failed) throw failed;

  const brands = brandsRes.data ?? [];
  const tasks = tasksRes.data ?? [];

  return (companiesRes.data ?? []).map((company: any, index: number) => {
    const companyBrands = brands
      .filter((brand: any) => brand.company_id === company.id)
      .map((brand: any) => ({
        name: brand.name as string,
        tasks: tasks.filter((task: any) => task.brand_id === brand.id).map((task: any) => task.title as string),
      }));
    const companyTasks = tasks.filter((task: any) => task.company_id === company.id && !task.brand_id);
    if (companyTasks.length > 0 || companyBrands.length === 0) {
      companyBrands.push({ name: company.name, tasks: companyTasks.map((task: any) => task.title as string) });
    }
    const hasOpenTasks = tasks.some(
      (task: any) =>
        task.status !== "Completed" &&
        (task.company_id === company.id || brands.some((brand: any) => brand.id === task.brand_id && brand.company_id === company.id))
    );
    return {
      id: index + 1,
      name: company.name,
      owner: company.organizations?.name ?? "Unassigned",
      type: company.focus_area || company.description || "Company",
      status: hasOpenTasks ? "In Progress" : "Active",
      brands: companyBrands,
    };
  });
};

const taskStatusColors: Record<string, string> = {
  "Active":"bg-primary/10 text-primary border-primary/20",
  "In Progress":"bg-primary/10 text-primary border-primary/20",
  "Pending":"bg-primary/10 text-primary border-primary/20",
  "Blocked":"bg-primary/10 text-primary border-primary/20"
};

const Plan = () => {
  const navigate = useNavigate();
  const { user, userRole, loading, signIn, signOut } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { data: organizations = [] } = useQuery({
    queryKey: ["plan-organizations", user?.id],
    queryFn: fetchPlanOrganizations,
    enabled: !!user,
  });

  // Update document title for SEO
  useEffect(() => {
    document.title = "Plan - ImpTrax Strategic Planning Hub";
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);

    try {
      const { error } = await signIn(loginForm.email, loginForm.password);

      if (error) {
        toast.error(error.message || "Invalid credentials");
      } else {
        toast.success("Successfully logged in");
      }
    } catch (error) {
      toast.error("Login failed. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Successfully logged out");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  // Loading state
  if (loading || isLoggingIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted ">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4 "></div>
          <p className="text-gray-600">Loading plan hub...</p>
        </div>
      </div>
    );
  }

  // Not authenticated: show login gate
  if (!user) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center p-4 ">
        <div className="w-full max-w-md ">
          <div className="text-center mb-8 ">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ">
              <Target className="w-8 h-8 text-white " />
            </div>
            <h1 className="text-3xl font-bold text-foreground ">
              plan.imptrax.com
            </h1>
            <p className="text-gray-600 mt-2 ">Strategic planning hub for ImpTrax organizations</p>
          </div>

          <Card className="border-0 shadow-corporate bg-white ">
            <CardHeader>
              <CardTitle className="text-2xl text-center ">Sign In Required</CardTitle>
              <CardDescription className="text-center">
                Please authenticate to access the planning dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className="bg-white"
                  />
                </div>
                <div>
                  <Input
                    type="password"
                    placeholder="Password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                    required
                    className="bg-white"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={isLoggingIn}
                >
                  {isLoggingIn ? "Signing in..." : "Access Plan Hub"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="mt-6 text-center ">
            <button
              onClick={() => navigate("/")}
              className="text-sm text-gray-500 hover:text-primary transition-colors"
            >
              � Back to ImpTrax.com
            </button>
          </div>
        </div>
      </div>
    );
  }

  const userDisplayName = user.email?.split("@")[0] || "User";
  const userInitials = userDisplayName.slice(0, 2).toUpperCase();

  const totalTasks = organizations.reduce(
    (acc, org) => acc + org.brands.reduce((brandAcc, brand) => brandAcc + brand.tasks.length, 0),
    0
  );

  const completedTasks = Math.floor(totalTasks * 0.35); // Placeholder progress
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const menuItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "organizations", label: "Organizations", icon: Building2 },
    { id: "tasks", label: "Tasks", icon: CheckSquare },
    { id: "companies", label: "Companies", icon: Briefcase },
    { id: "team", label: "Team", icon: Users },
  ];

  const renderMainContent = () => {
    switch (activeTab) {
      case "organizations":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between ">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 ">Organizations</h2>
                <p className="text-gray-600">Manage ImpTrax portfolio companies and brands</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90 ">
                Add Organization
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 ">
              {organizations.map((org) => (
                <Card key={org.id} className="group hover:shadow-lg transition-all duration-200 border-0 shadow-lg bg-white overflow-hidden ">
                  <div className="h-2 bg-primary "></div>
                  <CardHeader>
                    <div className="flex items-start justify-between ">
                      <div>
                        <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors ">
                          {org.name}
                        </CardTitle>
                        <CardDescription className="mt-1">{org.type}</CardDescription>
                      </div>
                      <Badge variant="outline" className={taskStatusColors[org.status]}>
                        {org.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center text-sm text-gray-600 ">
                        <Users className="w-4 h-4 mr-2 " />
                        Owner: <span className="font-medium ml-1 ">{org.owner}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 ">
                        <Briefcase className="w-4 h-4 mr-2 " />
                        {org.brands.length} brand{org.brands.length !== 1 ? "s" : ""}
                      </div>
                      <div className="border-t pt-4 ">
                        <p className="text-sm font-medium text-gray-700 mb-2 ">Active Initiatives</p>
                        <div className="space-y-2">
                          {org.brands.map((brand, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm ">
                              <span className="text-gray-600">{brand.name}</span>
                              <span className="text-xs text-gray-400 ">{brand.tasks.length} tasks</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case "tasks":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between ">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 ">Task Board</h2>
                <p className="text-gray-600">Track progress across all organizations</p>
              </div>
              <Button className="bg-primary hover:bg-primary/90 ">
                New Task
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
              {["To Do", "In Progress", "Done"].map((column) => (
                <Card key={column} className="border-0 shadow-lg bg-gray-50/50 ">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-bold uppercase tracking-wide text-gray-600 ">{column}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {organizations.flatMap((org) =>
                      org.brands.flatMap((brand) =>
                        brand.tasks.map((task, idx) => {
                          const columnIndex = ["To Do", "In Progress", "Done"].indexOf(column);
                          const taskIndex = org.id * 10 + idx;
                          // Distribute tasks across columns deterministically for demo
                          const assignedColumn = taskIndex % 3;
                          if (assignedColumn !== columnIndex) return null;

                          return (
                            <div
                              key={`${org.id}-${brand.name}-${task}-${idx}`}
                              className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                            >
                              <div className="flex items-start justify-between mb-2 ">
                                <p className="font-medium text-gray-900 text-sm ">{task}</p>
                                <Badge variant="outline" className="text-xs">
                                  {org.name}
                                </Badge>
                              </div>
                              <p className="text-xs text-gray-500 mb-3 ">{brand.name}</p>
                              <div className="flex items-center justify-between ">
                                <div className="flex items-center space-x-2 ">
                                  <Avatar className="w-5 h-5 ">
                                    <AvatarFallback className="text-[10px] bg-primary/10 text-primary ">
                                      {userInitials}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-xs text-gray-500 ">{userDisplayName}</span>
                                </div>
                                {columnIndex === 2 ? (
                                  <CheckSquare className="w-4 h-4 text-primary " />
                                ) : columnIndex === 1 ? (
                                  <TrendingUp className="w-4 h-4 text-primary " />
                                ) : (
                                  <AlertCircle className="w-4 h-4 text-gray-400 " />
                                )}
                              </div>
                            </div>
                          );
                        })
                      )
                    ).filter(Boolean)}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case "companies":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 ">Companies</h2>
              <p className="text-gray-600">Entity portfolio and ownership structure</p>
            </div>

            <Card className="border-0 shadow-lg ">
              <CardHeader>
                <CardTitle>Portfolio Overview</CardTitle>
                <CardDescription>Consolidated view of all ImpTrax entities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 ">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 ">Company</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 ">Type</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 ">Owner</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 ">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 ">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {organizations.map((org) => (
                        <tr key={org.id} className="border-b border-gray-50 hover:bg-gray-50/50 ">
                          <td className="py-4 px-4 font-medium text-gray-900 ">{org.name}</td>
                          <td className="py-4 px-4 text-sm text-gray-600 ">{org.type}</td>
                          <td className="py-4 px-4 text-sm text-gray-600 ">{org.owner}</td>
                          <td className="py-4 px-4 ">
                            <Badge variant="outline" className={taskStatusColors[org.status]}>
                              {org.status}
                            </Badge>
                          </td>
                          <td className="py-4 px-4 ">
                            <Button variant="ghost" size="sm" className="text-primary hover:text-primary ">
                              View <ArrowRight className="w-4 h-4 ml-1 " />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "team":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 ">Team</h2>
              <p className="text-gray-600">Plan hub members and roles</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
              <Card className="border-0 shadow-lg ">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 ">
                    <Avatar className="w-14 h-14 ">
                      <AvatarFallback className="bg-primary text-white text-lg ">
                        {userInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-gray-900 ">{userDisplayName}</p>
                      <p className="text-sm text-gray-500 ">{user.email}</p>
                      <Badge variant="outline" className="mt-2 capitalize ">
                        {userRole || "Member"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg bg-secondary ">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3 ">
                    <Shield className="w-6 h-6 text-primary " />
                    <h3 className="font-bold text-gray-900 ">Role & Access</h3>
                  </div>
                  <p className="text-sm text-gray-600 ">
                    Your current role is <span className="font-semibold capitalize ">{userRole || "Member"}</span>.
                    Contact an administrator to request additional permissions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "overview":
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="bg-primary rounded-xl p-6 text-white shadow-lg ">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between ">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-2 ">
                    Welcome back, {userDisplayName}
                  </h2>
                  <p className="text-white/70">
                    Here's your strategic planning overview for ImpTrax portfolio.
                  </p>
                </div>
                <div className="mt-4 md:mt-0 ">
                  <Button
                    variant="secondary"
                    className="bg-white/20 text-white hover:bg-white/30 border-0"
                    onClick={() => setActiveTab("organizations")}
                  >
                    View Organizations <ArrowRight className="w-4 h-4 ml-2 " />
                  </Button>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
              {[
                { title: "Organizations", value: organizations.length.toString(), icon: Building2, color: "bg-primary" },
                { title: "Total Brands", value: organizations.reduce((acc, org) => acc + org.brands.length, 0).toString(), icon: Globe, color: "bg-primary" },
                { title: "Open Tasks", value: totalTasks.toString(), icon: CheckSquare, color: "bg-primary" },
                { title: "Completion", value: `${progressPercentage}%`, icon: Target, color: "bg-primary" }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-lg transition-shadow ">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between ">
                        <div>
                          <p className="text-sm font-medium text-gray-600 ">{stat.title}</p>
                          <p className="text-3xl font-bold text-gray-900 mt-1 ">{stat.value}</p>
                        </div>
                        <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center shadow-md`}>
                          <Icon className="w-6 h-6 text-white " />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Progress + Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
              <Card className="lg:col-span-2 border-0 shadow-lg ">
                <CardHeader>
                  <CardTitle>Portfolio Roadmap</CardTitle>
                  <CardDescription>Strategic initiatives across all organizations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {organizations.map((org) => (
                      <div key={org.id}>
                        <div className="flex items-center justify-between mb-2 ">
                          <div className="flex items-center space-x-2 ">
                            <Building2 className="w-4 h-4 text-primary " />
                            <span className="font-medium text-gray-900 ">{org.name}</span>
                          </div>
                          <span className="text-sm text-gray-500 ">
                            {org.brands.reduce((acc, brand) => acc + brand.tasks.length, 0)} tasks
                          </span>
                        </div>
                        <Progress
                          value={org.status === "Active" ? 65 : org.status === "In Progress " ? 35 : 10}
                          className="h-2"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg ">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest planning updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {organizations.slice(0, 3).map((org) => (
                      <div key={org.id} className="flex items-start space-x-3 p-3 rounded-lg bg-primary/5 ">
                        <Calendar className="w-5 h-5 text-primary mt-0.5 " />
                        <div>
                          <p className="font-medium text-sm text-gray-900 ">{org.name}</p>
                          <p className="text-xs text-gray-500 ">
                            {org.brands[0]?.tasks[0] || "Planning in progress"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Access Tabs */}
            <Tabs defaultValue="organizations" className="w-full">
              <TabsList className="bg-white shadow-md mb-6 ">
                <TabsTrigger value="organizations" onClick={() => setActiveTab("organizations")}>
                  Organizations
                </TabsTrigger>
                <TabsTrigger value="tasks" onClick={() => setActiveTab("tasks")}>
                  Tasks
                </TabsTrigger>
                <TabsTrigger value="companies" onClick={() => setActiveTab("companies")}>
                  Companies
                </TabsTrigger>
              </TabsList>
              <TabsContent value="organizations">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
                  {organizations.map((org) => (
                    <Card key={org.id} className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer " onClick={() => setActiveTab("organizations")}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{org.name}</CardTitle>
                        <CardDescription>{org.type}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm ">
                          <span className="text-gray-600">{org.brands.length} brands</span>
                          <ArrowRight className="w-4 h-4 text-primary " />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="tasks">
                <Card className="border-0 shadow-md ">
                  <CardContent className="p-6">
                    <p className="text-gray-600 mb-4 ">Open the Tasks tab for the full task board.</p>
                    <Button
                      onClick={() => setActiveTab("tasks")}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Open Task Board
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="companies">
                <Card className="border-0 shadow-md ">
                  <CardContent className="p-6">
                    <p className="text-gray-600 mb-4 ">View detailed company information and ownership structure.</p>
                    <Button
                      onClick={() => setActiveTab("companies")}
                      className="bg-primary hover:bg-primary/90"
                    >
                      View Companies
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 ">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white shadow-lg transition-all duration-200 flex flex-col`}>
        {/* Logo */}
        <div className="p-4 border-b ">
          <div className="flex items-center space-x-3 ">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 ">
              <Target className="w-4 h-4 text-white " />
            </div>
            {!sidebarCollapsed && (
              <div className="overflow-hidden">
                <span className="font-semibold text-gray-800 block truncate ">Plan Hub</span>
                <span className="text-xs text-gray-500 block truncate ">imptrax.com</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 ">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      activeTab === item.id
                        ? 'bg-primary/5 text-primary border-r-2 border-primary'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0 " />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User Profile */}
        {!sidebarCollapsed && (
          <div className="p-4 border-t ">
            <div className="flex items-center space-x-3 ">
              <Avatar className="w-8 h-8 ">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="bg-primary text-white text-xs ">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0 ">
                <p className="text-sm font-medium text-gray-900 truncate ">{userDisplayName}</p>
                <p className="text-xs text-gray-500 truncate ">{user.email}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden ">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm border-b px-6 py-4 ">
          <div className="flex items-center justify-between ">
            <div className="flex items-center space-x-4 ">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                {sidebarCollapsed ? <Menu className="w-5 h-5 " /> : <X className="w-5 h-5 " />}
              </Button>
              <h2 className="text-xl font-semibold text-gray-800 capitalize ">{activeTab}</h2>
            </div>

            <div className="flex items-center space-x-4 ">
              {/* Search */}
              <div className="relative hidden md:block ">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 " />
                <Input
                  placeholder="Search plans, tasks, companies..."
                  className="pl-10 w-64 lg:w-80"
                />
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5 " />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full text-xs "></span>
              </Button>

              {/* Settings */}
              <Button variant="ghost" size="sm">
                <Settings className="w-5 h-5 " />
              </Button>

              {/* User Profile */}
              <div className="flex items-center space-x-2 ">
                <Avatar className="w-8 h-8 ">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-primary text-white text-xs ">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block ">
                  <p className="text-sm font-medium ">{userDisplayName}</p>
                  <p className="text-xs text-gray-500 capitalize ">{userRole || "Member"}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 " />
              </div>

              {/* Logout */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-primary hover:text-primary hover:bg-primary/5"
              >
                <LogOut className="w-4 h-4 " />
              </Button>
            </div>
          </div>
        </header>

        {/* Main Panel */}
        <main className="flex-1 overflow-y-auto p-6 ">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
};

export default Plan;
