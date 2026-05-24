import { useState, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { trpc } from '@/providers/trpc';
import { toast } from 'sonner';
import {
  FileText,
  Upload,
  Trash2,
  Download,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowLeft,
  FileUp,
  Calendar,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router';

export function CVAdmin() {
  const navigate = useNavigate();
  const { ref, isInView } = useInView();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const utils = trpc.useUtils();
  const { data: cvs, isLoading: isLoadingCVs } = trpc.cv.list.useQuery();

  const createCV = trpc.cv.create.useMutation({
    onSuccess: () => {
      toast.success('CV subido exitosamente');
      setTitle('');
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      utils.cv.list.invalidate();
      utils.cv.getLatest.invalidate();
    },
    onError: (err) => {
      toast.error('Error al subir CV: ' + err.message);
    },
  });

  const deleteCV = trpc.cv.delete.useMutation({
    onSuccess: () => {
      toast.success('CV eliminado correctamente');
      utils.cv.list.invalidate();
      utils.cv.getLatest.invalidate();
    },
    onError: (err) => {
      toast.error('Error al eliminar CV: ' + err.message);
    },
  });

  const setActive = trpc.cv.setActive.useMutation({
    onSuccess: () => {
      toast.success('Estado actualizado');
      utils.cv.list.invalidate();
      utils.cv.getLatest.invalidate();
    },
    onError: (err) => {
      toast.error('Error al actualizar estado: ' + err.message);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast.error('Solo se permiten archivos PDF');
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!title.trim()) {
      toast.error('Ingresa un título para el CV');
      return;
    }
    if (!selectedFile) {
      toast.error('Selecciona un archivo PDF');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      createCV.mutate({
        title: title.trim(),
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        fileData: base64,
      });
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este CV?')) {
      deleteCV.mutate({ id });
    }
  };

  const handleDownload = (cv: { fileData: string; fileName: string; fileType: string }) => {
    const byteCharacters = atob(cv.fileData);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: cv.fileType });

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = cv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-5xl mx-auto section-padding py-12 lg:py-20">
        <div ref={ref}>
          {/* Header */}
          <div
            className={`mb-12 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-primary mb-6 -ml-4"
              onClick={() => navigate('/')}
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Volver al portafolio
            </Button>

            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-8 h-8 text-primary" />
              <h1 className="text-3xl sm:text-4xl font-bold">
                Gestionar <span className="gradient-text">Hojas de Vida</span>
            </h1>
            </div>
            <p className="text-muted-foreground max-w-xl">
              Sube nuevas versiones de tu hoja de vida, descarga las existentes o elimina las que ya no necesites.
            </p>
          </div>

          {/* Upload Section */}
          <div
            className={`glass-card rounded-2xl p-6 lg:p-8 mb-8 transition-all duration-700 delay-100 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <Upload className="w-5 h-5 text-primary" />
              Subir nuevo CV
            </h2>

            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Título / Descripción
                </label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej: CV 2024 - Desarrollador Full Stack"
                  className="bg-secondary/50 border-border/50 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Archivo PDF
                </label>
                <div className="flex gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    variant="outline"
                    className="border-border/50 hover:border-primary/50 hover:bg-primary/5 flex-1 justify-start"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <FileUp className="mr-2 w-4 h-4" />
                    {selectedFile ? selectedFile.name : 'Seleccionar PDF'}
                  </Button>
                </div>
              </div>
            </div>

            <Button
              onClick={handleUpload}
              disabled={createCV.isPending || !title.trim() || !selectedFile}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
              size="lg"
            >
              {createCV.isPending ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Subiendo...
                </>
              ) : (
                <>
                  <Upload className="mr-2 w-4 h-4" />
                  Subir CV
                </>
              )}
            </Button>
          </div>

          {/* CV List */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              CVs subidos ({cvs?.length ?? 0})
            </h2>

            {isLoadingCVs ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : !cvs?.length ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No hay CVs subidos
                </h3>
                <p className="text-sm text-muted-foreground">
                  Sube tu primera hoja de vida usando el formulario de arriba.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cvs.map((cv) => (
                  <div
                    key={cv.id}
                    className="glass-card rounded-xl p-5 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      {/* Icon + Info */}
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-foreground truncate">
                            {cv.title}
                          </h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              {cv.fileName}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(cv.createdAt).toLocaleDateString('es-CO', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0">
                        {cv.isActive ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-green-500/10 text-green-400 text-xs font-medium">
                            <CheckCircle2 className="w-3 h-3" />
                            Activo
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-muted/50 text-muted-foreground text-xs font-medium">
                            <XCircle className="w-3 h-3" />
                            Inactivo
                          </span>
                        )}

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-primary"
                          onClick={() =>
                            setActive.mutate({ id: cv.id, isActive: !cv.isActive })
                          }
                          disabled={setActive.isPending}
                          title={cv.isActive ? 'Desactivar' : 'Activar'}
                        >
                          {cv.isActive ? (
                            <ToggleRight className="w-4 h-4" />
                          ) : (
                            <ToggleLeft className="w-4 h-4" />
                          )}
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-primary"
                          onClick={() => handleDownload(cv)}
                          title="Descargar"
                        >
                          <Download className="w-4 h-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => handleDelete(cv.id)}
                          disabled={deleteCV.isPending}
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
