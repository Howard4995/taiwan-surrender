import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Gift, ShoppingCart, Truck, Hamburger, Phone, Lightning, Copy, Check, Sparkle } from '@phosphor-icons/react'
import type { RewardCode } from '@/types'
import { toast } from 'sonner'

interface RewardCodesProps {
  rewards: RewardCode[]
  onClaimReward: (rewardId: string) => void
  currentUser: string | null
  isAdmin: boolean
}

const categoryIcons = {
  supermarket: ShoppingCart,
  ecommerce: Gift,
  transport: Truck,
  food: Hamburger,
  telecom: Phone,
  utilities: Lightning,
}

const categoryLabels = {
  supermarket: '超市 Supermarket',
  ecommerce: '電商 E-commerce',
  transport: '交通 Transport',
  food: '餐飲 Food',
  telecom: '電信 Telecom',
  utilities: '生活 Utilities',
}

export default function RewardCodes({ rewards, onClaimReward, currentUser, isAdmin }: RewardCodesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    toast.success('代碼已複製 / Code copied')
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const filteredRewards = rewards.filter(reward => {
    const matchesCategory = selectedCategory === 'all' || reward.category === selectedCategory
    const matchesSearch = reward.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          reward.merchant.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const unclaimedCount = rewards.filter(r => !r.claimed).length
  const claimedByUserCount = rewards.filter(r => r.claimed && r.claimedBy === currentUser).length

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkle size={28} weight="fill" className="text-accent" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">獎勵代碼</h2>
          </div>
          <p className="text-sm text-muted-foreground">Reward Codes - 提交報告後可兌換優惠券</p>
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <Card className="flex-1 sm:flex-initial">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{unclaimedCount}</div>
                <div className="text-xs text-muted-foreground">可用 Available</div>
              </div>
            </CardContent>
          </Card>
          <Card className="flex-1 sm:flex-initial">
            <CardContent className="pt-4 pb-3 px-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{claimedByUserCount}</div>
                <div className="text-xs text-muted-foreground">已兌換 Claimed</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="搜尋商家或優惠... Search merchant or offer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-7 h-auto">
          <TabsTrigger value="all" className="gap-1 text-xs sm:text-sm py-2">
            全部 All
          </TabsTrigger>
          {Object.entries(categoryLabels).map(([key, label]) => {
            const Icon = categoryIcons[key as keyof typeof categoryIcons]
            const count = rewards.filter(r => r.category === key && !r.claimed).length
            return (
              <TabsTrigger key={key} value={key} className="gap-1 flex-col sm:flex-row text-xs py-2">
                <Icon size={16} />
                <span className="hidden sm:inline">{label.split(' ')[0]}</span>
                <span className="sm:hidden">{label.split(' ')[0]}</span>
                {count > 0 && <Badge variant="secondary" className="ml-1 text-xs h-4 px-1">{count}</Badge>}
              </TabsTrigger>
            )
          })}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          {filteredRewards.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Gift size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">沒有找到符合條件的獎勵代碼</p>
                <p className="text-sm text-muted-foreground">No reward codes found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRewards.map((reward) => {
                const Icon = categoryIcons[reward.category]
                const isClaimed = reward.claimed
                const isClaimedByCurrentUser = reward.claimedBy === currentUser
                const canClaim = !isClaimed || isAdmin

                return (
                  <Card 
                    key={reward.id} 
                    className={`relative overflow-hidden transition-all hover:shadow-md ${
                      isClaimed && !isClaimedByCurrentUser ? 'opacity-60' : ''
                    }`}
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 ${
                      isClaimed ? 'bg-muted' : 'bg-gradient-to-r from-accent via-primary to-accent'
                    }`} />
                    
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`p-2 rounded-lg ${isClaimed ? 'bg-muted' : 'bg-accent/10'}`}>
                            <Icon size={20} className={isClaimed ? 'text-muted-foreground' : 'text-accent'} />
                          </div>
                          <Badge variant={isClaimed ? 'secondary' : 'default'} className="text-xs">
                            {reward.merchant}
                          </Badge>
                        </div>
                        {isClaimed && (
                          <Badge variant="outline" className="text-xs">
                            {isClaimedByCurrentUser ? '已兌換' : '已被兌換'}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg leading-tight">{reward.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {reward.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl font-bold text-accent">{reward.value}</div>
                          <div className="text-xs text-muted-foreground">優惠金額</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">有效期限</div>
                          <div className="text-sm font-medium">{reward.expiryDate}</div>
                        </div>
                      </div>

                      {(canClaim || isClaimedByCurrentUser) && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Input
                              value={reward.code}
                              readOnly
                              className="font-mono text-center font-bold tracking-wider"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCopyCode(reward.code)}
                              className="shrink-0"
                            >
                              {copiedCode === reward.code ? (
                                <Check size={16} className="text-green-600" />
                              ) : (
                                <Copy size={16} />
                              )}
                            </Button>
                          </div>
                          
                          {!isClaimed && (
                            <Button
                              onClick={() => onClaimReward(reward.id)}
                              className="w-full"
                              size="sm"
                            >
                              <Gift size={16} className="mr-1.5" />
                              兌換此代碼 Claim Code
                            </Button>
                          )}
                          
                          {isClaimed && isClaimedByCurrentUser && (
                            <div className="text-xs text-muted-foreground text-center py-1">
                              已於 {new Date(reward.claimedAt!).toLocaleDateString('zh-TW')} 兌換
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
