import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MagnifyingGlass, FileText, User, Info, Phone, Trash, Warning } from '@phosphor-icons/react'
import type { DefectionReport } from '@/types'
import { toast } from 'sonner'

interface ReportsDashboardProps {
  reports: DefectionReport[]
  setReports: (update: (reports: DefectionReport[]) => DefectionReport[]) => void
  isAdmin: boolean
  currentUser: string | null
}

export default function ReportsDashboard({ reports, setReports, isAdmin, currentUser }: ReportsDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReport, setSelectedReport] = useState<DefectionReport | null>(null)

  const filteredReports = reports.filter(report => {
    const query = searchQuery.toLowerCase()
    return (
      report.id.toLowerCase().includes(query) ||
      report.personalInfo.name.toLowerCase().includes(query) ||
      report.intelligence.category.toLowerCase().includes(query) ||
      report.personalInfo.nationality.toLowerCase().includes(query)
    )
  })

  const getStatusBadge = (status: string) => {
    const variants = {
      new: { label: '新提交 New', className: 'bg-accent text-accent-foreground' },
      reviewed: { label: '已審核 Reviewed', className: 'bg-primary text-primary-foreground' },
      verified: { label: '已驗證 Verified', className: 'bg-secondary text-secondary-foreground' }
    }
    const variant = variants[status as keyof typeof variants] || variants.new
    return <Badge className={variant.className}>{variant.label}</Badge>
  }

  const getUrgencyBadge = (urgency: string) => {
    const variants = {
      low: { label: '低 Low', className: 'bg-muted text-muted-foreground' },
      medium: { label: '中 Medium', className: 'bg-primary/70 text-primary-foreground' },
      high: { label: '高 High', className: 'bg-destructive/70 text-destructive-foreground' },
      critical: { label: '緊急 Critical', className: 'bg-destructive text-destructive-foreground' }
    }
    const variant = variants[urgency as keyof typeof variants] || variants.medium
    return <Badge className={variant.className}>{variant.label}</Badge>
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleDelete = (reportId: string) => {
    setReports((currentReports) => currentReports.filter(r => r.id !== reportId))
    setSelectedReport(null)
    toast.success('報告已刪除 / Report deleted')
  }

  return (
    <>
      <div className="max-w-6xl mx-auto">
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <FileText size={28} weight="fill" className="text-primary sm:w-8 sm:h-8" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                {isAdmin ? '所有報告 All Reports' : '我的報告 My Reports'}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                共 {reports.length} 份報告 / Total {reports.length} reports
                {isAdmin && <span className="ml-2 text-primary">(管理員視圖 Admin View)</span>}
              </p>
            </div>
          </div>

          <div className="relative">
            <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground sm:w-5 sm:h-5" />
            <Input
              placeholder="搜尋報告 ID、姓名、類別..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 sm:pl-10 h-10 sm:h-10 text-sm"
            />
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 sm:py-16 gap-3 sm:gap-4">
              <FileText size={48} className="text-muted-foreground/50 sm:w-16 sm:h-16" />
              <div className="text-center px-4">
                <h3 className="text-base sm:text-lg font-semibold mb-1">
                  {searchQuery ? '無搜尋結果 No Results' : '尚無報告 No Reports'}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {searchQuery 
                    ? '請嘗試其他搜尋關鍵字 / Try different search terms'
                    : isAdmin
                      ? '系統中尚無任何報告 / No reports in the system yet'
                      : '您尚未提交任何報告 / You have not submitted any reports yet'
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredReports.map((report) => (
              <Card
                key={report.id}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 active:scale-[0.98] sm:hover:scale-[1.02] border-2"
                onClick={() => setSelectedReport(report)}
              >
                <CardHeader className="pb-3 sm:pb-6">
                  <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                    {getStatusBadge(report.status)}
                    {getUrgencyBadge(report.intelligence.urgency)}
                  </div>
                  <CardTitle className="text-base sm:text-lg font-mono break-all">{report.id}</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">{formatDate(report.timestamp)}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-col gap-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-muted-foreground sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="font-medium truncate">{report.personalInfo.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Info size={14} className="text-muted-foreground sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="text-muted-foreground truncate">{report.intelligence.category}</span>
                    </div>
                    <p className="text-muted-foreground line-clamp-2 mt-1 sm:mt-2">
                      {report.intelligence.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] mx-4 p-0">
          {selectedReport && (
            <>
              <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4">
                <div className="flex items-start justify-between gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <DialogTitle className="text-lg sm:text-2xl font-mono mb-1 sm:mb-2 break-all">{selectedReport.id}</DialogTitle>
                    <DialogDescription className="text-xs sm:text-sm">
                      {formatDate(selectedReport.timestamp)}
                    </DialogDescription>
                  </div>
                  <div className="flex gap-1.5 sm:gap-2 flex-wrap justify-end">
                    {getStatusBadge(selectedReport.status)}
                    {getUrgencyBadge(selectedReport.intelligence.urgency)}
                  </div>
                </div>
              </DialogHeader>

              <ScrollArea className="max-h-[calc(90vh-180px)] sm:max-h-[calc(90vh-200px)]">
                <div className="flex flex-col gap-4 sm:gap-6 px-4 sm:px-6 pb-3 sm:pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <User size={18} weight="fill" className="text-primary sm:w-5 sm:h-5" />
                      <h3 className="font-semibold text-base sm:text-lg">個人資訊 Personal Information</h3>
                    </div>
                    <Separator className="mb-2 sm:mb-3" />
                    <div className="grid gap-2 sm:gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">姓名 Name</p>
                        <p className="font-medium break-all">{selectedReport.personalInfo.name}</p>
                      </div>
                      {selectedReport.personalInfo.age && (
                        <div>
                          <p className="text-muted-foreground mb-0.5 sm:mb-1">年齡 Age</p>
                          <p className="font-medium">{selectedReport.personalInfo.age}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">國籍 Nationality</p>
                        <p className="font-medium break-all">{selectedReport.personalInfo.nationality}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">當前位置 Location</p>
                        <p className="font-medium break-all">{selectedReport.personalInfo.currentLocation}</p>
                      </div>
                      {selectedReport.personalInfo.occupation && (
                        <div className="sm:col-span-2">
                          <p className="text-muted-foreground mb-0.5 sm:mb-1">職業 Occupation</p>
                          <p className="font-medium break-all">{selectedReport.personalInfo.occupation}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <Info size={18} weight="fill" className="text-primary sm:w-5 sm:h-5" />
                      <h3 className="font-semibold text-base sm:text-lg">情報詳情 Intelligence Details</h3>
                    </div>
                    <Separator className="mb-2 sm:mb-3" />
                    <div className="flex flex-col gap-2 sm:gap-3 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">類別 Category</p>
                        <p className="font-medium">{selectedReport.intelligence.category}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">詳細描述 Description</p>
                        <p className="font-medium whitespace-pre-wrap break-words">{selectedReport.intelligence.description}</p>
                      </div>
                      {selectedReport.intelligence.additionalDetails && (
                        <div>
                          <p className="text-muted-foreground mb-0.5 sm:mb-1">補充資訊 Additional Details</p>
                          <p className="font-medium whitespace-pre-wrap break-words">{selectedReport.intelligence.additionalDetails}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <Phone size={18} weight="fill" className="text-primary sm:w-5 sm:h-5" />
                      <h3 className="font-semibold text-base sm:text-lg">聯絡方式 Contact Information</h3>
                    </div>
                    <Separator className="mb-2 sm:mb-3" />
                    <div className="grid gap-2 sm:gap-3 sm:grid-cols-2 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">聯絡方式 Method</p>
                        <p className="font-medium break-all">{selectedReport.contact.preferredMethod}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">聯絡資訊 Contact Info</p>
                        <p className="font-medium font-mono break-all">{selectedReport.contact.contactInfo}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-muted-foreground mb-0.5 sm:mb-1">安全聯絡 Safe to Contact</p>
                        <Badge variant={selectedReport.contact.safeToContact ? 'default' : 'destructive'} className="text-xs">
                          {selectedReport.contact.safeToContact ? '是 Yes' : '否 No'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollArea>

              <Separator />

              <div className="flex gap-2 sm:gap-3 px-4 sm:px-6 pb-4 sm:pb-6 pt-3 sm:pt-4">
                <Button 
                  onClick={() => setSelectedReport(null)}
                  variant="outline"
                  className="flex-1 h-10 sm:h-10"
                >
                  關閉 Close
                </Button>
                {isAdmin && (
                  <Button 
                    onClick={() => handleDelete(selectedReport.id)}
                    variant="destructive"
                    className="gap-1.5 sm:gap-2 h-10 sm:h-10"
                  >
                    <Trash size={14} className="sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">刪除 Delete</span>
                    <span className="sm:hidden">刪除</span>
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
