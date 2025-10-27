import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Lock, ShieldCheck, User, Warning } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface LoginPageProps {
  onLogin: (username: string, isAdmin: boolean) => void
  credentials: Map<string, string>
}

const ADMIN_USERNAME = 'howard'
const ADMIN_PASSWORD = 'howard'

export default function LoginPage({ onLogin, credentials }: LoginPageProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const storedPassword = credentials.get(username)
      
      if (!storedPassword) {
        toast.error('帳號不存在 / Account does not exist')
        setIsLoading(false)
        return
      }

      if (storedPassword !== password) {
        toast.error('密碼錯誤 / Incorrect password')
        setIsLoading(false)
        return
      }

      toast.success('登入成功 / Login successful')
      onLogin(username, false)
    } catch (error) {
      toast.error('登入失敗 / Login failed')
      console.error('Login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
        toast.error('管理員帳號或密碼錯誤 / Invalid admin credentials')
        setIsLoading(false)
        return
      }

      toast.success('管理員登入成功 / Admin login successful')
      onLogin(username, true)
    } catch (error) {
      toast.error('登入失敗 / Login failed')
      console.error('Admin login error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Alert className="border-2 border-primary/50 bg-primary/5 mb-6">
        <Lock size={20} weight="fill" className="text-primary" />
        <AlertTitle className="text-base sm:text-lg font-bold">
          登入查看報告 Login to View Reports
        </AlertTitle>
        <AlertDescription className="text-xs sm:text-sm mt-2">
          <p className="mb-2">
            • 提交報告的用戶：使用生成的帳號密碼登入，只能查看自己的報告
          </p>
          <p className="mb-2">
            • 管理員：可以查看所有報告並進行管理
          </p>
          <p className="text-muted-foreground text-xs">
            Users can only view their own reports. Admins can view all reports.
          </p>
        </AlertDescription>
      </Alert>

      <Card className="border-2">
        <CardHeader className="px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck size={24} weight="fill" className="text-primary" />
            <CardTitle className="text-xl sm:text-2xl">登入系統 Login</CardTitle>
          </div>
          <CardDescription className="text-xs sm:text-sm">
            選擇您的身份進行登入
            <br />
            Select your login method
          </CardDescription>
        </CardHeader>
        <CardContent className="px-4 sm:px-6 pb-4 sm:pb-6">
          <Tabs defaultValue="user" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="user" className="gap-2">
                <User size={16} />
                使用者 User
              </TabsTrigger>
              <TabsTrigger value="admin" className="gap-2">
                <ShieldCheck size={16} />
                管理員 Admin
              </TabsTrigger>
            </TabsList>

            <TabsContent value="user">
              <form onSubmit={handleUserLogin} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="user-username">帳號 Username</Label>
                  <Input
                    id="user-username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="提交報告時生成的帳號 / Generated username"
                    required
                    autoComplete="username"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="user-password">密碼 Password</Label>
                  <Input
                    id="user-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="提交報告時生成的密碼 / Generated password"
                    required
                    autoComplete="current-password"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  size="lg"
                  className="w-full gap-2 mt-2"
                >
                  <User size={18} weight="fill" />
                  {isLoading ? '登入中... Logging in...' : '登入 Login'}
                </Button>

                <div className="p-3 rounded-lg bg-muted/20 border">
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground block mb-1">使用者說明:</strong>
                    • 使用提交報告時自動生成的帳號密碼
                    <br />
                    • 登入後只能查看自己提交的報告
                    <br />
                    <span className="text-xs">Use the credentials generated when you submitted your report</span>
                  </p>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="admin">
              <form onSubmit={handleAdminLogin} className="flex flex-col gap-4">
                <Alert className="border-destructive/50 bg-destructive/5">
                  <Warning size={16} weight="fill" className="text-destructive" />
                  <AlertDescription className="text-xs">
                    僅限授權管理員訪問 / Authorized administrators only
                  </AlertDescription>
                </Alert>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="admin-username">管理員帳號 Admin Username</Label>
                  <Input
                    id="admin-username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="輸入管理員帳號 / Enter admin username"
                    required
                    autoComplete="username"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="admin-password">管理員密碼 Admin Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="輸入管理員密碼 / Enter admin password"
                    required
                    autoComplete="current-password"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  size="lg"
                  className="w-full gap-2 mt-2"
                >
                  <ShieldCheck size={18} weight="fill" />
                  {isLoading ? '驗證中... Verifying...' : '管理員登入 Admin Login'}
                </Button>

                <div className="p-3 rounded-lg bg-muted/20 border">
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground block mb-1">管理員權限:</strong>
                    • 查看所有用戶提交的報告
                    <br />
                    • 刪除和管理報告
                    <br />
                    <span className="text-xs">View and manage all reports in the system</span>
                  </p>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
