import { useState } from "react";
import { Upload, FileText, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { api } from "../lib/api";

interface PDFUploaderProps {
  projectId?: number;
  onParseComplete?: (data: any) => void;
}

export function PDFUploader({ projectId, onParseComplete }: PDFUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setError(null);
      setResult(null);
    } else {
      setError("Пожалуйста, выберите PDF файл");
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      const response = await api.parsePDF(file, projectId);

      clearInterval(progressInterval);
      setProgress(100);

      if (response.success) {
        setResult(response.data);
        if (onParseComplete) {
          onParseComplete(response.data);
        }
      } else {
        setError(response.error || "Не удалось распарсить PDF");
      }
    } catch (err: any) {
      setError(err.message || "Произошла ошибка при загрузке");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="text-lg font-semibold mb-4">Загрузить PDF с экспликацией помещений</h3>

      <div className="space-y-4">
        {/* File Input */}
        <div>
          <label
            htmlFor="pdf-upload"
            className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-xl cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="mb-2 text-sm font-medium">
                {file ? file.name : "Нажмите для выбора файла"}
              </p>
              <p className="text-xs text-muted-foreground">PDF до 10 МБ</p>
            </div>
            <input
              id="pdf-upload"
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
              disabled={uploading}
            />
          </label>
        </div>

        {/* Progress Bar */}
        {uploading && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Парсинг PDF...</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Upload Button */}
        {file && !result && (
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Обработка...
              </>
            ) : (
              <>
                <FileText className="w-5 h-5" />
                Загрузить и распарсить
              </>
            )}
          </button>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Result */}
        {result && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 p-3 bg-chart-2/10 border border-chart-2/20 rounded-lg text-chart-2 text-sm">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span>PDF успешно распарсен!</span>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Всего помещений:</span>
                <span className="font-medium">{result.totalRoomsParsed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Этажей:</span>
                <span className="font-medium">{result.totalFloors}</span>
              </div>
              {result.floors && result.floors.length > 0 && (
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="text-xs font-semibold text-muted-foreground mb-2">
                    Распарсенные этажи:
                  </div>
                  {result.floors.map((floor: any, idx: number) => (
                    <div key={idx} className="text-xs">
                      • {floor.name} - {floor.rooms.length} помещений
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setFile(null);
                setResult(null);
                setProgress(0);
              }}
              className="w-full border-2 border-border py-2 rounded-xl text-sm font-medium hover:bg-muted transition-colors"
            >
              Загрузить другой файл
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
