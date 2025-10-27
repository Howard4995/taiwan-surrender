import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { User, Info, Phone, CheckCircle, Copy, Warning, MapPin } from '@phosphor-icons/react'
import { toast } from 'sonner'
import type { DefectionReport, UserCredentials } from '@/types'

interface SubmitReportProps {
  onSubmit: (report: DefectionReport, credentials: UserCredentials) => void
}

export default function SubmitReport({ onSubmit }: SubmitReportProps) {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [generatedId, setGeneratedId] = useState('')
  const [generatedUsername, setGeneratedUsername] = useState('')
  const [generatedPassword, setGeneratedPassword] = useState('')
  const [isGettingLocation, setIsGettingLocation] = useState(false)

  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [nationality, setNationality] = useState('')
  const [currentLocation, setCurrentLocation] = useState('')
  const [occupation, setOccupation] = useState('')

  const [category, setCategory] = useState('')
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high' | 'critical'>('medium')
  const [description, setDescription] = useState('')
  const [additionalDetails, setAdditionalDetails] = useState('')

  const [preferredMethod, setPreferredMethod] = useState('')
  const [contactInfo, setContactInfo] = useState('')
  const [safeToContact, setSafeToContact] = useState(true)

  const generateRandomString = (length: number) => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  const getLocationFromCoordinates = async (latitude: number, longitude: number): Promise<string> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=zh-TW,zh,en`
      )
      const data = await response.json()
      
      if (data.address) {
        const parts: string[] = []
        if (data.address.city) parts.push(data.address.city)
        else if (data.address.town) parts.push(data.address.town)
        else if (data.address.village) parts.push(data.address.village)
        
        if (data.address.state) parts.push(data.address.state)
        if (data.address.country) parts.push(data.address.country)
        
        return parts.join(', ') || data.display_name
      }
      
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
    } catch (error) {
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
    }
  }

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('您的瀏覽器不支援定位功能 / Geolocation not supported')
      return
    }

    setIsGettingLocation(true)
    toast.loading('正在獲取位置... / Getting location...')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        const locationString = await getLocationFromCoordinates(latitude, longitude)
        
        setCurrentLocation(locationString)
        setIsGettingLocation(false)
        toast.dismiss()
        toast.success('位置已自動填寫 / Location filled automatically')
      },
      (error) => {
        setIsGettingLocation(false)
        toast.dismiss()
        
        let errorMessage = '無法獲取位置 / Unable to get location'
        if (error.code === error.PERMISSION_DENIED) {
          errorMessage = '位置權限被拒絕 / Location permission denied'
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errorMessage = '位置信息不可用 / Location unavailable'
        } else if (error.code === error.TIMEOUT) {
          errorMessage = '獲取位置超時 / Location timeout'
        }
        
        toast.error(errorMessage)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !nationality || !currentLocation || !category || !description || !preferredMethod || !contactInfo) {
      toast.error('請填寫所有必填欄位 / Please fill all required fields')
      return
    }

    const reportId = `TR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
    const username = `user${generateRandomString(8)}`
    const password = generateRandomString(12)
    
    const report: DefectionReport = {
      id: reportId,
      timestamp: Date.now(),
      status: 'new',
      userId: username,
      personalInfo: {
        name,
        age,
        nationality,
        currentLocation,
        occupation
      },
      intelligence: {
        category,
        urgency,
        description,
        additionalDetails
      },
      contact: {
        preferredMethod,
        contactInfo,
        safeToContact
      }
    }

    const credentials: UserCredentials = {
      username,
      password,
      createdAt: Date.now()
    }

    onSubmit(report, credentials)
    setGeneratedId(reportId)
    setGeneratedUsername(username)
    setGeneratedPassword(password)
    setShowConfirmation(true)

    setName('')
    setAge('')
    setNationality('')
    setCurrentLocation('')
    setOccupation('')
    setCategory('')
    setUrgency('medium')
    setDescription('')
    setAdditionalDetails('')
    setPreferredMethod('')
    setContactInfo('')
    setSafeToContact(true)

    toast.success('報告已成功提交 / Report submitted successfully')
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast.success(`${label}已複製 / ${label} copied`)
  }

  return (
    <>
      <div className="max-w-3xl mx-auto">
        <Card className="border-2">
          <CardHeader className="px-4 sm:px-6 py-4 sm:py-6">
            <CardTitle className="text-2xl sm:text-3xl">提交投誠報告 Submit Defection Report</CardTitle>
            <CardDescription className="text-sm">
              請提供詳細且準確的資訊。所有資料將被嚴格保密。
              <br className="hidden sm:block" />
              <span className="hidden sm:inline">Please provide detailed and accurate information. All data will be strictly confidential.</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:gap-8">
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <User size={20} weight="fill" className="text-primary sm:w-6 sm:h-6" />
                  <h3 className="text-lg sm:text-xl font-semibold">個人資訊 Personal Information</h3>
                </div>
                <Separator />
                
                <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">姓名 Full Name *</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="姓名 / name"
                      required
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="age">年齡 Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="年齡"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="nationality">國籍 Nationality *</Label>
                    <Input
                      id="nationality"
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                      placeholder="中華人民共和國 / PRC"
                      required
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="location">當前位置 Current Location *</Label>
                    <div className="flex gap-2">
                      <Input
                        id="location"
                        value={currentLocation}
                        onChange={(e) => setCurrentLocation(e.target.value)}
                        placeholder="福建省 / Fujian Province"
                        required
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={handleGetCurrentLocation}
                        disabled={isGettingLocation}
                        className="shrink-0"
                        title="使用瀏覽器定位 / Use browser location"
                      >
                        <MapPin size={18} weight={isGettingLocation ? "fill" : "regular"} className={isGettingLocation ? "animate-pulse" : ""} />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="occupation">職業/職位 Occupation/Position</Label>
                  <Input
                    id="occupation"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="軍官 / Military Officer"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <Info size={20} weight="fill" className="text-primary sm:w-6 sm:h-6" />
                  <h3 className="text-lg sm:text-xl font-semibold">情報詳情 Intelligence Details</h3>
                </div>
                <Separator />
                
                <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="category">類別 Category *</Label>
                    <Select value={category} onValueChange={setCategory} required>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="選擇類別 / Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="military">軍事情報 Military Intelligence</SelectItem>
                        <SelectItem value="political">政治情報 Political Intelligence</SelectItem>
                        <SelectItem value="economic">經濟情報 Economic Intelligence</SelectItem>
                        <SelectItem value="technology">科技情報 Technology Intelligence</SelectItem>
                        <SelectItem value="defection">投誠意向 Defection Intent</SelectItem>
                        <SelectItem value="other">其他 Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="urgency">緊急程度 Urgency Level *</Label>
                    <Select value={urgency} onValueChange={(v) => setUrgency(v as any)} required>
                      <SelectTrigger id="urgency">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">低 Low</SelectItem>
                        <SelectItem value="medium">中 Medium</SelectItem>
                        <SelectItem value="high">高 High</SelectItem>
                        <SelectItem value="critical">緊急 Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="description">詳細描述 Detailed Description *</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="請提供詳細的情報資訊... / Please provide detailed intelligence information..."
                    rows={6}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="additional">補充資訊 Additional Details</Label>
                  <Textarea
                    id="additional"
                    value={additionalDetails}
                    onChange={(e) => setAdditionalDetails(e.target.value)}
                    placeholder="任何其他相關資訊... / Any other relevant information..."
                    rows={4}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <Phone size={20} weight="fill" className="text-primary sm:w-6 sm:h-6" />
                  <h3 className="text-lg sm:text-xl font-semibold">聯絡方式 Contact Information</h3>
                </div>
                <Separator />
                
                <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="method">聯絡方式 Preferred Method *</Label>
                    <Select value={preferredMethod} onValueChange={setPreferredMethod} required>
                      <SelectTrigger id="method">
                        <SelectValue placeholder="選擇方式 / Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="encrypted-email">加密電郵 Encrypted Email</SelectItem>
                        <SelectItem value="secure-phone">安全電話 Secure Phone</SelectItem>
                        <SelectItem value="signal">Signal</SelectItem>
                        <SelectItem value="telegram">Telegram</SelectItem>
                        <SelectItem value="in-person">面談 In Person</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contact">聯絡資訊 Contact Info *</Label>
                    <Input
                      id="contact"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Email / Phone / Username"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 sm:p-4 rounded-lg border border-border bg-muted/30 gap-3">
                  <div className="flex flex-col gap-1 flex-1 min-w-0">
                    <Label htmlFor="safe-contact" className="cursor-pointer text-sm sm:text-base">
                      安全聯絡 Safe to Contact
                    </Label>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      目前是否可以安全地與您聯繫？
                      <br className="hidden sm:block" />
                      <span className="hidden sm:inline">Is it currently safe to contact you?</span>
                    </p>
                  </div>
                  <Switch
                    id="safe-contact"
                    checked={safeToContact}
                    onCheckedChange={setSafeToContact}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:gap-3 pt-2 sm:pt-4">
                <Button type="submit" size="lg" className="w-full text-base sm:text-lg gap-2 h-12 sm:h-11">
                  <CheckCircle size={20} weight="fill" />
                  提交報告 Submit Report
                </Button>
                <p className="text-xs text-center text-muted-foreground px-2">
                  提交後您將收到唯一識別碼以便追蹤報告
                  <br className="hidden sm:block" />
                  <span className="hidden sm:inline">You will receive a unique ID to track your report after submission</span>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="sm:max-w-lg mx-4">
          <DialogHeader>
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="rounded-full bg-accent/20 p-2 sm:p-3">
                <CheckCircle size={40} weight="fill" className="text-accent sm:w-12 sm:h-12" />
              </div>
            </div>
            <DialogTitle className="text-center text-xl sm:text-2xl">報告已提交 Report Submitted</DialogTitle>
            <DialogDescription className="text-center pt-2 text-sm">
              您的報告已安全提交。已為您生成專屬帳號密碼。
              <br className="hidden sm:block" />
              <span className="hidden sm:inline">Your report has been submitted. Account credentials generated.</span>
            </DialogDescription>
          </DialogHeader>
          
          <Alert className="border-2 border-destructive/50 bg-destructive/5">
            <Warning size={18} weight="fill" className="text-destructive" />
            <AlertDescription className="text-xs">
              <strong className="text-destructive">重要提示 Important:</strong>
              <br />
              請立即保存以下資訊！這是唯一查看您報告的方式。
              <br />
              Save this information now! This is the only way to access your report.
            </AlertDescription>
          </Alert>

          <div className="flex flex-col gap-3 py-2">
            <div className="flex flex-col gap-2 p-3 sm:p-4 bg-muted rounded-lg border-2">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">報告編號 Report ID</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1.5"
                  onClick={() => copyToClipboard(generatedId, 'Report ID')}
                >
                  <Copy size={14} />
                  <span className="text-xs">複製</span>
                </Button>
              </div>
              <p className="text-base sm:text-lg font-bold font-mono tracking-wider text-primary break-all">
                {generatedId}
              </p>
            </div>

            <div className="flex flex-col gap-2 p-3 sm:p-4 bg-primary/5 rounded-lg border-2 border-primary/20">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">帳號 Username</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1.5"
                  onClick={() => copyToClipboard(generatedUsername, 'Username')}
                >
                  <Copy size={14} />
                  <span className="text-xs">複製</span>
                </Button>
              </div>
              <p className="text-base sm:text-lg font-bold font-mono text-primary break-all">
                {generatedUsername}
              </p>
            </div>

            <div className="flex flex-col gap-2 p-3 sm:p-4 bg-primary/5 rounded-lg border-2 border-primary/20">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">密碼 Password</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1.5"
                  onClick={() => copyToClipboard(generatedPassword, 'Password')}
                >
                  <Copy size={14} />
                  <span className="text-xs">複製</span>
                </Button>
              </div>
              <p className="text-base sm:text-lg font-bold font-mono text-primary break-all">
                {generatedPassword}
              </p>
            </div>

            <div className="p-3 bg-muted/50 rounded-lg border">
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">使用說明 Instructions:</strong>
                <br />
                • 使用此帳號密碼登入「報告列表」查看您的報告
                <br />
                • 系統不會再次顯示此密碼，請妥善保存
                <br />
                • Use these credentials to login and view your report
                <br />
                • This password will not be shown again, please save it
              </p>
            </div>

            <Button onClick={() => setShowConfirmation(false)} className="w-full h-11" size="lg">
              我已保存 I've Saved It
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
