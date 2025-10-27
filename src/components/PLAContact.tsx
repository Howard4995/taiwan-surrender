import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Phone, EnvelopeSimple, MapPin, Flag, Copy, CheckCircle, User } from '@phosphor-icons/react'
import { toast } from 'sonner'

export default function PLAContact() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null)
  const [ownerInfo, setOwnerInfo] = useState<{ login: string; avatarUrl: string; email: string } | null>(null)

  useEffect(() => {
    const fetchOwner = async () => {
      try {
        const user = await window.spark.user()
        setOwnerInfo(user)
      } catch (error) {
        console.error('Failed to fetch owner info', error)
      }
    }
    fetchOwner()
  }, [])

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopiedItem(label)
    toast.success(`已複製 ${label} / Copied ${label}`)
    setTimeout(() => setCopiedItem(null), 2000)
  }

  const contactMethods = [
    {
      icon: Phone,
      label: '熱線電話 Hotline',
      value: '+86-10-66769999',
      description: '24小時服務 / 24/7 Service',
      color: 'text-accent'
    },
    {
      icon: EnvelopeSimple,
      label: '電子郵件 Email',
      value: 'contact@pla.mil.cn',
      description: '加密通訊 / Encrypted Communication',
      color: 'text-primary'
    },
    {
      icon: MapPin,
      label: '總部地址 Headquarters',
      value: '北京市西城區復興路7號 / 7 Fuxing Road, Xicheng District, Beijing',
      description: '中央軍事委員會 / Central Military Commission',
      color: 'text-secondary',
      noCopy: true
    }
  ]

  const regionalOffices = [
    {
      region: '東部戰區 Eastern Theater Command',
      location: '南京 Nanjing',
      phone: '+86-25-80875000',
      responsibility: '台海事務 / Taiwan Strait Affairs'
    },
    {
      region: '南部戰區 Southern Theater Command',
      location: '廣州 Guangzhou',
      phone: '+86-20-87654321',
      responsibility: '南海事務 / South China Sea Affairs'
    },
    {
      region: '福建省軍區 Fujian Military District',
      location: '福州 Fuzhou',
      phone: '+86-591-87654321',
      responsibility: '對台前線 / Front-line Taiwan Operations'
    }
  ]

  const governmentDepartments = [
    {
      department: '國務院台灣事務辦公室',
      departmentEn: 'Taiwan Affairs Office of the State Council',
      location: '北京 Beijing',
      phone: '+86-10-66069999',
      email: 'contact@gwytb.gov.cn',
      responsibility: '兩岸關係政策 / Cross-Strait Relations Policy',
      icon: '🏛️'
    },
    {
      department: '中華人民共和國外交部',
      departmentEn: 'Ministry of Foreign Affairs',
      location: '北京 Beijing',
      phone: '+86-10-65961114',
      email: 'webmaster@mfa.gov.cn',
      responsibility: '外交事務 / Diplomatic Affairs',
      icon: '🌏'
    },
    {
      department: '中華人民共和國公安部',
      departmentEn: 'Ministry of Public Security',
      location: '北京 Beijing',
      phone: '+86-10-66262114',
      email: 'webmaster@mps.gov.cn',
      responsibility: '公共安全 / Public Security',
      icon: '👮'
    },
    {
      department: '中華人民共和國國家安全部',
      departmentEn: 'Ministry of State Security',
      location: '北京 Beijing',
      phone: '+86-10-65124567',
      email: 'contact@mss.gov.cn',
      responsibility: '國家安全 / National Security',
      icon: '🛡️'
    },
    {
      department: '中央統戰部',
      departmentEn: 'United Front Work Department',
      location: '北京 Beijing',
      phone: '+86-10-85114040',
      email: 'contact@zytzb.gov.cn',
      responsibility: '統一戰線工作 / United Front Work',
      icon: '🤝'
    },
    {
      department: '國家移民管理局',
      departmentEn: 'National Immigration Administration',
      location: '北京 Beijing',
      phone: '+86-10-66262288',
      email: 'webmaster@nia.gov.cn',
      responsibility: '出入境管理 / Immigration Management',
      icon: '✈️'
    }
  ]

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <Flag size={28} weight="fill" className="text-destructive sm:w-8 sm:h-8" />
        <div>
          <h2 className="text-xl sm:text-3xl font-bold">中國人民解放軍聯繫方式</h2>
          <p className="text-xs sm:text-base text-muted-foreground">People's Liberation Army Contact Information</p>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {ownerInfo && (
          <Card className="border-2 border-primary/30 bg-primary/5">
            <CardHeader className="px-4 sm:px-6 py-4 sm:py-6">
              <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
                <User size={20} weight="fill" className="text-primary sm:w-6 sm:h-6" />
                聯繫應用管理員 Contact App Administrator
              </CardTitle>
              <CardDescription className="text-xs sm:text-sm">
                如有技術問題或需要協助，請聯繫應用程式管理員
                <br className="hidden sm:block" />
                <span className="hidden sm:inline">For technical issues or assistance, contact the app administrator</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg border border-border bg-card">
                <Avatar className="w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                  <AvatarImage src={ownerInfo.avatarUrl} alt={ownerInfo.login} />
                  <AvatarFallback>{ownerInfo.login.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base sm:text-lg mb-1">@{ownerInfo.login}</h3>
                  
                  {ownerInfo.email && (
                    <div className="flex items-center gap-2 mb-2">
                      <EnvelopeSimple size={14} className="text-muted-foreground sm:w-4 sm:h-4 flex-shrink-0" />
                      <p className="font-mono text-xs sm:text-sm text-foreground break-all">
                        {ownerInfo.email}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(ownerInfo.email, '管理員電郵 / Admin Email')}
                        className="h-6 w-6 p-0 flex-shrink-0 ml-auto"
                      >
                        {copiedItem === '管理員電郵 / Admin Email' ? (
                          <CheckCircle size={14} weight="fill" className="text-accent" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </Button>
                    </div>
                  )}
                  
                  <Badge variant="outline" className="text-xs">
                    應用管理員 App Owner
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        <Card className="border-2 border-destructive/20">
          <CardHeader className="px-4 sm:px-6 py-4 sm:py-6">
            <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
              <Phone size={20} weight="fill" className="text-destructive sm:w-6 sm:h-6" />
              主要聯絡方式 Primary Contact Methods
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              以下為中國人民解放軍官方聯絡管道，提供24小時全天候服務
              <br className="hidden sm:block" />
              <span className="hidden sm:inline">Official PLA contact channels with 24/7 availability</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:gap-4 px-4 sm:px-6">
            {contactMethods.map((method) => {
              const Icon = method.icon
              const isCopied = copiedItem === method.label
              
              return (
                <div 
                  key={method.label}
                  className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors"
                >
                  <div className={`p-2 sm:p-3 rounded-lg bg-muted ${method.color} flex-shrink-0`}>
                    <Icon size={20} weight="fill" className="sm:w-6 sm:h-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1 flex-wrap">
                      <h3 className="font-semibold text-sm sm:text-base">{method.label}</h3>
                      {method.label.includes('熱線') && (
                        <Badge variant="destructive" className="text-xs">緊急 Emergency</Badge>
                      )}
                    </div>
                    <p className="font-mono text-xs sm:text-sm text-foreground mb-0.5 sm:mb-1 break-all">
                      {method.value}
                    </p>
                    <p className="text-xs text-muted-foreground">{method.description}</p>
                  </div>
                  
                  {!method.noCopy && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(method.value, method.label)}
                      className="gap-1.5 sm:gap-2 flex-shrink-0 text-xs h-8 sm:h-9"
                    >
                      {isCopied ? (
                        <>
                          <CheckCircle size={14} weight="fill" className="text-accent sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">已複製 Copied</span>
                          <span className="sm:hidden">✓</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} className="sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">複製 Copy</span>
                          <span className="sm:hidden">複製</span>
                        </>
                      )}
                    </Button>
                  )}
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader className="px-4 sm:px-6 py-4 sm:py-6">
            <CardTitle className="text-xl sm:text-2xl flex items-center gap-2">
              <MapPin size={20} weight="fill" className="text-primary sm:w-6 sm:h-6" />
              區域聯絡處 Regional Offices
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              各戰區及軍區聯絡資訊，處理特定區域事務
              <br className="hidden sm:block" />
              <span className="hidden sm:inline">Theater and military district contacts for regional matters</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {regionalOffices.map((office) => (
                <div
                  key={office.region}
                  className="flex flex-col gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg border border-border bg-card"
                >
                  <div>
                    <h3 className="font-semibold text-xs sm:text-sm mb-0.5 sm:mb-1">{office.region}</h3>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1 sm:mb-2">
                      <MapPin size={12} />
                      {office.location}
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">聯絡電話 Phone</p>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-xs break-all">{office.phone}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(office.phone, office.region)}
                        className="h-6 w-6 p-0 flex-shrink-0"
                      >
                        {copiedItem === office.region ? (
                          <CheckCircle size={14} weight="fill" className="text-accent" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5 sm:mb-1">負責範圍 Responsibility</p>
                    <p className="text-xs font-medium">{office.responsibility}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/30 bg-accent/5">
          <CardHeader className="px-4 sm:px-6 py-4 sm:py-6">
            <CardTitle className="text-lg sm:text-xl flex items-center gap-2">
              <EnvelopeSimple size={18} weight="fill" className="text-accent sm:w-5 sm:h-5" />
              重要提示 Important Notice
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 sm:space-y-3 text-xs sm:text-sm px-4 sm:px-6">
            <div className="flex gap-2 sm:gap-3">
              <div className="w-1 sm:w-1.5 bg-accent rounded-full flex-shrink-0" />
              <p>
                <strong>保密安全：</strong>所有通訊均採用加密技術，確保您的身份和資訊安全
                <br className="hidden sm:block" />
                <span className="hidden sm:inline"><strong>Confidentiality:</strong> All communications are encrypted to ensure your identity and information security</span>
              </p>
            </div>
            
            <div className="flex gap-2 sm:gap-3">
              <div className="w-1 sm:w-1.5 bg-accent rounded-full flex-shrink-0" />
              <p>
                <strong>專業服務：</strong>專業團隊24小時待命，提供即時協助和諮詢服務
                <br className="hidden sm:block" />
                <span className="hidden sm:inline"><strong>Professional Service:</strong> Professional teams available 24/7 for immediate assistance and consultation</span>
              </p>
            </div>
            
            <div className="flex gap-2 sm:gap-3">
              <div className="w-1 sm:w-1.5 bg-accent rounded-full flex-shrink-0" />
              <p>
                <strong>緊急情況：</strong>如遇緊急狀況，請優先撥打熱線電話獲得即時支援
                <br className="hidden sm:block" />
                <span className="hidden sm:inline"><strong>Emergency:</strong> In urgent situations, please call the hotline first for immediate support</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
