import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Shield, FileText, Phone, SignOut, Lock, User, Gift } from '@phosphor-icons/react'
import SubmitReport from '@/components/SubmitReport'
import ReportsDashboard from '@/components/ReportsDashboard'
import PLAContact from '@/components/PLAContact'
import LoginPage from '@/components/LoginPage'
import RewardCodes from '@/components/RewardCodes'
import type { DefectionReport, UserCredentials, RewardCode } from '@/types'
import { toast } from 'sonner'

const generateSampleReports = (): DefectionReport[] => {
  const categories = ['軍事情報 Military Intelligence', '政治動態 Political Developments', '經濟資訊 Economic Information', '技術轉移 Technology Transfer', '人員動向 Personnel Movements']
  const urgencies: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical']
  const statuses: Array<'new' | 'reviewed' | 'verified'> = ['new', 'reviewed', 'verified']
  const locations = ['福建省', '廣東省', '浙江省', '上海市', '北京市', '江蘇省', '山東省', '遼寧省']
  const occupations = ['軍官', '政府官員', '工程師', '研究員', '商人', '教師', '技術人員', '分析師']
  const contactMethods = ['加密電郵 Encrypted Email', '安全通話 Secure Call', '直接會面 In-Person Meeting', '匿名訊息 Anonymous Message']
  
  const reports: DefectionReport[] = []
  const now = Date.now()
  
  for (let i = 0; i < 25; i++) {
    const userId = `user${(i % 10) + 1}`
    const reportId = `RPT${String(i + 1).padStart(4, '0')}`
    const daysAgo = Math.floor(Math.random() * 90)
    const timestamp = now - (daysAgo * 24 * 60 * 60 * 1000)
    
    reports.push({
      id: reportId,
      timestamp,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      userId,
      personalInfo: {
        name: `報告者 ${i + 1}`,
        age: String(25 + Math.floor(Math.random() * 30)),
        nationality: '中華人民共和國',
        currentLocation: locations[Math.floor(Math.random() * locations.length)],
        occupation: occupations[Math.floor(Math.random() * occupations.length)]
      },
      intelligence: {
        category: categories[Math.floor(Math.random() * categories.length)],
        urgency: urgencies[Math.floor(Math.random() * urgencies.length)],
        description: `情報報告 ${reportId} - 重要訊息內容`,
        additionalDetails: `詳細補充資料和觀察記錄`
      },
      contact: {
        preferredMethod: contactMethods[Math.floor(Math.random() * contactMethods.length)],
        contactInfo: `contact${i + 1}@secure.net`,
        safeToContact: Math.random() > 0.3
      }
    })
  }
  
  return reports
}

const generateRewardCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 12; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
    if ((i + 1) % 4 === 0 && i < 11) {
      code += '-'
    }
  }
  return code
}

const generateRewardCodes = (): RewardCode[] => {
  const rewards: RewardCode[] = [
    { id: 'RW001', title: '全聯福利中心折價券', description: '全聯消費滿500元折抵使用', code: generateRewardCode(), value: 'NT$300', category: 'supermarket', merchant: '全聯', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW002', title: '蝦皮購物優惠券', description: '蝦皮商城全館滿1000折200', code: generateRewardCode(), value: 'NT$200', category: 'ecommerce', merchant: '蝦皮', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW003', title: '家樂福量販折扣', description: '家樂福量販店滿888折100', code: generateRewardCode(), value: 'NT$100', category: 'supermarket', merchant: '家樂福', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW004', title: 'momo購物金', description: 'momo購物網全館折抵', code: generateRewardCode(), value: 'NT$250', category: 'ecommerce', merchant: 'momo', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW005', title: '悠遊卡加值金', description: '悠遊卡儲值優惠', code: generateRewardCode(), value: 'NT$100', category: 'transport', merchant: '悠遊卡', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW006', title: 'Foodpanda外送折扣', description: '熊貓外送滿300折100', code: generateRewardCode(), value: 'NT$100', category: 'food', merchant: 'Foodpanda', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW007', title: 'UberEats優食券', description: 'UberEats滿400折120', code: generateRewardCode(), value: 'NT$120', category: 'food', merchant: 'UberEats', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW008', title: '7-ELEVEN商品券', description: '7-11門市商品折抵', code: generateRewardCode(), value: 'NT$50', category: 'supermarket', merchant: '7-ELEVEN', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW009', title: '全家便利商店券', description: '全家FamilyMart消費折抵', code: generateRewardCode(), value: 'NT$50', category: 'supermarket', merchant: '全家', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW010', title: 'PChome購物折價', description: 'PChome24h購物滿999折150', code: generateRewardCode(), value: 'NT$150', category: 'ecommerce', merchant: 'PChome', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW011', title: '中華電信帳單折抵', description: '中華電信月租費折抵', code: generateRewardCode(), value: 'NT$100', category: 'telecom', merchant: '中華電信', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW012', title: '台灣大哥大優惠', description: '台灣大哥大帳單折扣', code: generateRewardCode(), value: 'NT$80', category: 'telecom', merchant: '台灣大哥大', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW013', title: '遠傳電信折扣券', description: '遠傳電信月租優惠', code: generateRewardCode(), value: 'NT$80', category: 'telecom', merchant: '遠傳', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW014', title: '台灣高鐵車票折扣', description: '高鐵標準車廂車票折抵', code: generateRewardCode(), value: 'NT$200', category: 'transport', merchant: '台灣高鐵', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW015', title: 'iRent共享汽車', description: 'iRent租車折抵金', code: generateRewardCode(), value: 'NT$150', category: 'transport', merchant: 'iRent', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW016', title: 'WeMo電動機車', description: 'WeMo Scooter騎乘金', code: generateRewardCode(), value: 'NT$100', category: 'transport', merchant: 'WeMo', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW017', title: '台灣大車隊計程車', description: '55688計程車乘車金', code: generateRewardCode(), value: 'NT$100', category: 'transport', merchant: '台灣大車隊', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW018', title: '星巴克電子禮券', description: 'Starbucks飲品折抵', code: generateRewardCode(), value: 'NT$100', category: 'food', merchant: 'Starbucks', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW019', title: '麥當勞優惠券', description: 'McDonald\'s餐點折扣', code: generateRewardCode(), value: 'NT$80', category: 'food', merchant: '麥當勞', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW020', title: '肯德基折價券', description: 'KFC套餐折扣優惠', code: generateRewardCode(), value: 'NT$80', category: 'food', merchant: 'KFC', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW021', title: '台電電費折抵', description: '台灣電力公司電費優惠', code: generateRewardCode(), value: 'NT$100', category: 'utilities', merchant: '台電', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW022', title: '台水水費優惠', description: '台灣自來水公司水費折抵', code: generateRewardCode(), value: 'NT$50', category: 'utilities', merchant: '台水', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW023', title: '欣欣天然氣折扣', description: '天然氣瓦斯費折抵', code: generateRewardCode(), value: 'NT$80', category: 'utilities', merchant: '欣欣', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW024', title: '屈臣氏購物金', description: 'Watsons美妝保養折抵', code: generateRewardCode(), value: 'NT$120', category: 'supermarket', merchant: '屈臣氏', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW025', title: '康是美優惠券', description: 'Cosmed藥妝折扣', code: generateRewardCode(), value: 'NT$100', category: 'supermarket', merchant: '康是美', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW026', title: 'Netflix訂閱折扣', description: 'Netflix月費折抵一個月', code: generateRewardCode(), value: 'NT$390', category: 'utilities', merchant: 'Netflix', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW027', title: 'Friday影音券', description: 'friDay影音會員優惠', code: generateRewardCode(), value: 'NT$199', category: 'utilities', merchant: 'friDay', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW028', title: '誠品書店禮券', description: '誠品書店購書折抵', code: generateRewardCode(), value: 'NT$150', category: 'ecommerce', merchant: '誠品', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW029', title: 'Uniqlo服飾優惠', description: 'Uniqlo全館服飾折扣', code: generateRewardCode(), value: 'NT$200', category: 'ecommerce', merchant: 'Uniqlo', expiryDate: '2025/12/31', claimed: false },
    { id: 'RW030', title: '寶雅生活百貨', description: 'Poya寶雅消費折抵', code: generateRewardCode(), value: 'NT$100', category: 'supermarket', merchant: '寶雅', expiryDate: '2025/12/31', claimed: false },
  ]
  
  return rewards
}

function App() {
  const [reports, setReports] = useKV<DefectionReport[]>('defection-reports', [])
  const [userCredentials, setUserCredentials] = useKV<Record<string, string>>('user-credentials', {})
  const [rewardCodes, setRewardCodes] = useKV<RewardCode[]>('reward-codes', [])
  const [activeTab, setActiveTab] = useState('submit')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const sampleReports = generateSampleReports()
    setReports(sampleReports)
    
    const credentials: Record<string, string> = {}
    for (let i = 1; i <= 10; i++) {
      credentials[`user${i}`] = `pass${i}`
    }
    setUserCredentials(credentials)
    
    const rewards = generateRewardCodes()
    setRewardCodes(rewards)
    
    toast.success('已載入25份範例報告與30個獎勵代碼 / 25 reports & 30 reward codes loaded')
  }, [])

  const handleSubmitReport = (report: DefectionReport, credentials: UserCredentials) => {
    setReports((currentReports) => [report, ...(currentReports || [])])
    setUserCredentials((current) => ({
      ...current,
      [credentials.username]: credentials.password
    }))
    toast.success('報告已提交 / Report submitted')
  }

  const handleLogin = (username: string, admin: boolean) => {
    setIsAuthenticated(true)
    setCurrentUser(username)
    setIsAdmin(admin)
    setActiveTab('rewards')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentUser(null)
    setIsAdmin(false)
    setActiveTab('submit')
    toast.success('已登出 / Logged out')
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)
  }

  const handleClaimReward = (rewardId: string) => {
    setRewardCodes((currentRewards) => 
      (currentRewards || []).map(reward => 
        reward.id === rewardId 
          ? { ...reward, claimed: true, claimedBy: currentUser || undefined, claimedAt: Date.now() }
          : reward
      )
    )
    toast.success('獎勵代碼已兌換！/ Reward claimed!')
  }

  const credentialsMap = new Map(Object.entries(userCredentials || {}))

  const getUserReports = () => {
    if (!currentUser || !isAuthenticated) return []
    
    if (isAdmin) {
      return reports || []
    }
    
    return (reports || []).filter(report => report.userId === currentUser)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <Shield size={28} weight="fill" className="text-primary sm:w-8 sm:h-8" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">台灣投誠系統</h1>
                <p className="text-xs sm:text-sm text-muted-foreground">Taiwan Defection System</p>
              </div>
            </div>
            
            {isAuthenticated && (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                  {isAdmin ? (
                    <>
                      <Shield size={16} className="text-primary" />
                      <span className="text-xs font-medium text-primary">管理員 Admin</span>
                    </>
                  ) : (
                    <>
                      <User size={16} className="text-primary" />
                      <span className="text-xs font-medium text-primary">{currentUser}</span>
                    </>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="gap-1.5 text-xs sm:text-sm h-8 sm:h-9"
                >
                  <SignOut size={14} className="sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">登出 Logout</span>
                  <span className="sm:hidden">登出</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-4 sm:py-8 pb-20 sm:pb-8">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-4 mb-4 sm:mb-8 h-auto">
            <TabsTrigger value="submit" className="gap-1 sm:gap-2 flex-col sm:flex-row py-2 sm:py-2.5 px-2 sm:px-3">
              <FileText size={18} className="sm:w-[18px] sm:h-[18px]" />
              <span className="text-xs sm:text-sm">提交<span className="hidden sm:inline"> Submit</span></span>
            </TabsTrigger>
            <TabsTrigger 
              value="rewards" 
              className="gap-1 sm:gap-2 flex-col sm:flex-row py-2 sm:py-2.5 px-2 sm:px-3 relative"
            >
              <div className="flex items-center gap-1">
                <Gift size={18} className="sm:w-[18px] sm:h-[18px]" />
                {!isAuthenticated && <Lock size={12} className="sm:w-3 sm:h-3 absolute top-1 right-1" />}
              </div>
              <span className="text-xs sm:text-sm">獎勵<span className="hidden sm:inline"> Rewards</span></span>
            </TabsTrigger>
            <TabsTrigger 
              value="reports" 
              className="gap-1 sm:gap-2 flex-col sm:flex-row py-2 sm:py-2.5 px-2 sm:px-3 relative"
            >
              <div className="flex items-center gap-1">
                <Shield size={18} className="sm:w-[18px] sm:h-[18px]" />
                {!isAuthenticated && <Lock size={12} className="sm:w-3 sm:h-3 absolute top-1 right-1" />}
              </div>
              <span className="text-xs sm:text-sm">報告<span className="hidden sm:inline"> Reports</span></span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="gap-1 sm:gap-2 flex-col sm:flex-row py-2 sm:py-2.5 px-2 sm:px-3">
              <Phone size={18} className="sm:w-[18px] sm:h-[18px]" />
              <span className="text-xs sm:text-sm">聯絡<span className="hidden sm:inline"> Contact</span></span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="submit" className="mt-0">
            <SubmitReport onSubmit={handleSubmitReport} />
          </TabsContent>

          <TabsContent value="rewards" className="mt-0">
            {isAuthenticated ? (
              <RewardCodes 
                rewards={rewardCodes || []}
                onClaimReward={handleClaimReward}
                currentUser={currentUser}
                isAdmin={isAdmin}
              />
            ) : (
              <LoginPage onLogin={handleLogin} credentials={credentialsMap} />
            )}
          </TabsContent>

          <TabsContent value="reports" className="mt-0">
            {isAuthenticated ? (
              <ReportsDashboard 
                reports={getUserReports()} 
                setReports={setReports}
                isAdmin={isAdmin}
                currentUser={currentUser}
              />
            ) : (
              <LoginPage onLogin={handleLogin} credentials={credentialsMap} />
            )}
          </TabsContent>

          <TabsContent value="contact" className="mt-0">
            <PLAContact />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default App