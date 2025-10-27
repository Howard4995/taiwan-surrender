import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent } from '@/components/ui/card'
import { ShieldWarning, Lock, Eye, Database } from '@phosphor-icons/react'

export default function SecurityNotice() {
  return (
    <div className="max-w-4xl mx-auto mb-6">
      <Alert className="border-2 border-accent/50 bg-accent/10">
        <ShieldWarning size={20} weight="fill" className="text-accent" />
        <AlertTitle className="text-base sm:text-lg font-bold">
          安全與隱私須知 Security & Privacy Notice
        </AlertTitle>
        <AlertDescription className="mt-3">
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 text-xs sm:text-sm">
            <Card className="border-accent/30">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-start gap-2 mb-2">
                  <Lock size={16} weight="fill" className="text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">訪問控制 Access Control</p>
                    <p className="text-muted-foreground">
                      報告列表僅限應用擁有者訪問，使用 GitHub 身份驗證，無需設置密碼
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/30">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-start gap-2 mb-2">
                  <Database size={16} weight="fill" className="text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">數據存儲 Data Storage</p>
                    <p className="text-muted-foreground">
                      所有報告數據存儲在瀏覽器本地，不會上傳到任何外部服務器
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/30">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-start gap-2 mb-2">
                  <Eye size={16} weight="fill" className="text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">隱私保護 Privacy Protection</p>
                    <p className="text-muted-foreground">
                      請勿在公共設備上使用，瀏覽器數據可能被他人訪問
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/30">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-start gap-2 mb-2">
                  <ShieldWarning size={16} weight="fill" className="text-accent mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">安全建議 Security Tips</p>
                    <p className="text-muted-foreground">
                      定期清除瀏覽器數據，使用安全網絡連接，保護個人隱私
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </AlertDescription>
      </Alert>
    </div>
  )
}
