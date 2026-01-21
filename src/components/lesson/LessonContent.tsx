import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, AlertTriangle, ChevronRight, ChevronLeft } from 'lucide-react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { cn } from '@/lib/utils'
import type { LearningMaterial, ContentSection } from '@/data/learning-content'

interface LessonContentProps {
  material: LearningMaterial
  onComplete: () => void
  onBack?: () => void
}

export function LessonContent({ material, onComplete, onBack }: LessonContentProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 text-primary">
          <BookOpen className="h-5 w-5" />
          <span className="text-sm font-medium">Materi Pembelajaran</span>
        </div>
        <CardTitle className="mt-2">{material.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {material.content.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ContentSectionRenderer section={section} />
          </motion.div>
        ))}

        <div className="flex justify-between pt-6 border-t">
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              <ChevronLeft className="mr-1 h-4 w-4" />
              Kembali
            </Button>
          )}
          <Button onClick={onComplete} className={cn(!onBack && 'ml-auto')}>
            Lanjut ke Latihan
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function ContentSectionRenderer({ section }: { section: ContentSection }) {
  switch (section.type) {
    case 'heading':
      return (
        <h3 className="text-lg font-semibold text-foreground mt-6 first:mt-0">
          {section.content}
        </h3>
      )

    case 'text':
      return (
        <p className="text-muted-foreground leading-relaxed">
          {section.content}
        </p>
      )

    case 'list':
      return (
        <div className="space-y-2">
          {section.content && (
            <p className="font-medium text-foreground">{section.content}</p>
          )}
          <ul className="space-y-1.5 ml-4">
            {section.items?.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <span className="text-primary mt-1.5">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )

    case 'example':
      return (
        <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-blue-100 dark:bg-blue-900 p-1.5 mt-0.5">
              <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-blue-800 dark:text-blue-300 mb-2">Contoh</p>
              <div className="text-blue-700 dark:text-blue-400 text-sm whitespace-pre-line">
                {section.content}
              </div>
            </div>
          </div>
        </div>
      )

    case 'table':
      return (
        <div className="space-y-2">
          {section.content && (
            <p className="font-medium text-foreground">{section.content}</p>
          )}
          {section.tableData && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-muted">
                    {section.tableData.header.map((h, i) => (
                      <th key={i} className="border border-border px-3 py-2 text-left font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.tableData.rows.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-background' : 'bg-muted/50'}>
                      {row.map((cell, j) => (
                        <td key={j} className="border border-border px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )

    case 'tip':
      return (
        <div className="rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-green-100 dark:bg-green-900 p-1.5 mt-0.5">
              <Lightbulb className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-green-800 dark:text-green-300 mb-1">Tips</p>
              <p className="text-green-700 dark:text-green-400 text-sm">
                {section.content}
              </p>
            </div>
          </div>
        </div>
      )

    case 'warning':
      return (
        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-amber-100 dark:bg-amber-900 p-1.5 mt-0.5">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-amber-800 dark:text-amber-300 mb-1">Perhatian</p>
              <div className="text-amber-700 dark:text-amber-400 text-sm whitespace-pre-line">
                {section.content}
              </div>
            </div>
          </div>
        </div>
      )

    default:
      return null
  }
}
