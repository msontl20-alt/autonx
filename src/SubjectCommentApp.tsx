import React, {useState, useCallback, useMemo, useRef, useEffect} from 'react';
import * as XLSX from 'xlsx';
import {motion, AnimatePresence} from 'motion/react';
import {
  Upload,
  FileSpreadsheet,
  Trash2,
  Wand2,
  Download,
  Copy,
  GraduationCap,
  CheckCircle,
  X,
  Book,
  Users,
  Calendar,
  FileCheck,
  RefreshCw,
  RotateCcw,
  Save,
  Pencil,
  User,
  Hash,
  MessageSquare,
  Type,
  Trophy,
  LayoutGrid,
  AlertTriangle,
  Plus,
  Check,
  BookOpen
} from 'lucide-react';
import {cn} from '@/src/lib/utils';
import {
  ALL_SUBJECTS_BANK,
  competenciesGood,
  competenciesFair,
  competenciesPoor,
  qualitiesGood,
  qualitiesFair,
  qualitiesPoor
} from './constants';

interface StudentData {
  _rowIndex: number;
  [key: string]: any;
}

type SubjectBankType = Record<string, Record<string, Record<string, string[]>>>;
type QualityLevel = 'good' | 'fair' | 'poor';
type QualityGroup = 'competencies' | 'qualities';
type QualityBankType = Record<QualityGroup, Record<QualityLevel, string[]>>;

const getDefaultQualityBank = (): QualityBankType => ({
  competencies: {
    good: [...competenciesGood],
    fair: [...competenciesFair],
    poor: [...competenciesPoor],
  },
  qualities: {
    good: [...qualitiesGood],
    fair: [...qualitiesFair],
    poor: [...qualitiesPoor],
  },
});

const getDefaultSubjectBank = (): SubjectBankType =>
  JSON.parse(JSON.stringify(ALL_SUBJECTS_BANK));

export default function SubjectCommentApp() {
  const [rawDataAOA, setRawDataAOA] = useState<any[][]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [headerRowIndex, setHeaderRowIndex] = useState(-1);
  const [studentsData, setStudentsData] = useState<StudentData[]>([]);
  const [workbook, setWorkbook] = useState<XLSX.WorkBook | null>(null);
  const [sheetName, setSheetName] = useState("");
  const [originalFileName, setOriginalFileName] = useState("");
  const [isProcessed, setIsProcessed] = useState(false);
  const [selectedPeriods, setSelectedPeriods] = useState<Set<"GK1" | "CK1" | "GK2" | "CK2">>(new Set(["CK1"]));
  const [filterEmptyComments, setFilterEmptyComments] = useState(false);
  const [showConfirm, setShowConfirm] = useState<{type: 'all' | 'comments', action: () => void} | null>(null);
  const [editingStudent, setEditingStudent] = useState<StudentData | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processProgress, setProcessProgress] = useState(0);

  // Config State
  const [subject, setSubject] = useState("Toán");
  const [gradeLevel, setGradeLevel] = useState("general");
  const [colMapping, setColMapping] = useState({
    name: "",
    studentId: "",
    gender: "",
    teacher: "",
    periods: {
      GK1: { score: "", level: "", comment: "" },
      CK1: { score: "", level: "", comment: "" },
      GK2: { score: "", level: "", comment: "" },
      CK2: { score: "", level: "", comment: "" },
    }
  });
  const [autoLevel, setAutoLevel] = useState(true);
  const [addQualities, setAddQualities] = useState(false);
  const [manualFirstNameCol, setManualFirstNameCol] = useState("");

  // Editable Comment Bank State
  const [subjectBank, setSubjectBank] = useState<SubjectBankType>(() => {
    try {
      const saved = localStorage.getItem('subject_comment_bank_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Error loading subject bank", e);
    }
    return getDefaultSubjectBank();
  });
  const [qualityBank, setQualityBank] = useState<QualityBankType>(() => {
    try {
      const saved = localStorage.getItem('subject_quality_bank_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error("Error loading quality bank", e);
    }
    return getDefaultQualityBank();
  });
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [bankTab, setBankTab] = useState<'subject' | 'quality'>('subject');
  const [bankSubject, setBankSubject] = useState('Toán');
  const [bankGrade, setBankGrade] = useState('general');
  const [bankCategory, setBankCategory] = useState<'excellent' | 'good' | 'fair' | 'poor'>('excellent');
  const [bankQualityGroup, setBankQualityGroup] = useState<QualityGroup>('competencies');
  const [bankQualityLevel, setBankQualityLevel] = useState<QualityLevel>('good');
  const [newBankSentence, setNewBankSentence] = useState('');
  const [editingBankIndex, setEditingBankIndex] = useState<number | null>(null);
  const [editingBankText, setEditingBankText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('subject_comment_bank_v1', JSON.stringify(subjectBank));
    } catch (e) {
      console.error("Error saving subject bank", e);
    }
  }, [subjectBank]);

  useEffect(() => {
    try {
      localStorage.setItem('subject_quality_bank_v1', JSON.stringify(qualityBank));
    } catch (e) {
      console.error("Error saving quality bank", e);
    }
  }, [qualityBank]);

  // UI State
  const [toast, setToast] = useState<{msg: string, type: 'success' | 'error'} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({msg, type});
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const saved = localStorage.getItem('report_helper_default_config');
    if (saved) {
      try {
        const config = JSON.parse(saved);
        if (config.subject) setSubject(config.subject);
        if (config.gradeLevel) setGradeLevel(config.gradeLevel);
      } catch (e) {
        console.error("Error loading initial config", e);
      }
    }
  }, []);

  const removeAccents = (str: string) => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  };

  const detectPeriodFromText = (str: string): "GK1" | "CK1" | "GK2" | "CK2" | null => {
    const clean = removeAccents(str.toLowerCase()).replace(/[-_/.,:()]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return null;
    if (/(^| )(gk1|gky1|gki1|giua ky 1|giua ki 1|giua ky i|giua ki i|giua hk1|giua hk 1|giua hki|giua hk i)( |$)/.test(clean)) return "GK1";
    if (/(^| )(ck1|cky1|cki1|cuoi ky 1|cuoi ki 1|cuoi ky i|cuoi ki i|cuoi hk1|cuoi hk 1|cuoi hki|cuoi hk i)( |$)/.test(clean)) return "CK1";
    if (/(^| )(gk2|gky2|gki2|giua ky 2|giua ki 2|giua ky ii|giua ki ii|giua hk2|giua hk 2|giua hkii|giua hk ii)( |$)/.test(clean)) return "GK2";
    if (/(^| )(ck2|cky2|cki2|cuoi ky 2|cuoi ki 2|cuoi ky ii|cuoi ki ii|cuoi hk2|cuoi hk 2|cuoi hkii|cuoi hk ii|cuoi nam|cn)( |$)/.test(clean)) return "CK2";
    if (/(^| )(hk1|hk 1|hoc ky 1|hoc ki 1|hoc ky i|hoc ki i|hki)( |$)/.test(clean)) return "CK1";
    if (/(^| )(hk2|hk 2|hoc ky 2|hoc ki 2|hoc ky ii|hoc ki ii|hkii)( |$)/.test(clean)) return "CK2";
    return null;
  };

  const normalizeHeaderText = (val: any): string =>
    String(val ?? "").replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();

  const buildUniqueHeaders = (aoa: any[][], hIdx: number, ws?: XLSX.WorkSheet): string[] => {
    const headerRow = aoa[hIdx] || [];
    const maxCols = Math.max(
      headerRow.length,
      hIdx > 0 && Array.isArray(aoa[hIdx - 1]) ? aoa[hIdx - 1].length : 0,
      hIdx > 1 && Array.isArray(aoa[hIdx - 2]) ? aoa[hIdx - 2].length : 0
    );
    const merges: XLSX.Range[] = (ws && ws['!merges']) || [];

    const getMergedHeaderText = (c: number): string => {
      const own = normalizeHeaderText(headerRow[c]);
      if (own) return own;

      // Resolve explicit Excel merges covering (hIdx, c)
      for (const m of merges) {
        if (m.s.r <= hIdx && m.e.r >= hIdx && m.s.c <= c && m.e.c >= c) {
          // Horizontally merged with a cell on the left (e.g. "Họ và tên" spanning C:D): leave right sub-col blank for firstName detection
          if (c > m.s.c) return "";
          const topVal = normalizeHeaderText(aoa[m.s.r]?.[m.s.c]);
          if (topVal) return topVal;
        }
      }

      // Fallback: check up to 2 rows above in the same column for vertically merged VnEdu headers (STT, Mã HS, Họ và tên...)
      for (let r = hIdx - 1; r >= Math.max(0, hIdx - 2); r--) {
        const upVal = normalizeHeaderText(aoa[r]?.[c]);
        if (!upVal) continue;
        const spansRight = merges.some(m => m.s.r === r && m.s.c === c && m.e.c > c);
        if (spansRight && !/(ho va ten|ho ten|ho & ten|ten)/i.test(removeAccents(upVal))) continue;
        if (!detectPeriodFromText(upVal)) return upVal;
      }

      return "";
    };

    // Propagate period labels from up to 2 rows above (handles merged vnEdu headers)
    const parentPeriods: Array<"GK1" | "CK1" | "GK2" | "CK2" | null> = new Array(maxCols).fill(null);
    for (let r = Math.max(0, hIdx - 2); r < hIdx; r++) {
      const row = aoa[r];
      if (!row || !Array.isArray(row)) continue;
      let lastPeriod: "GK1" | "CK1" | "GK2" | "CK2" | null = null;
      for (let c = 0; c < maxCols; c++) {
        const cellText = normalizeHeaderText(row[c]);
        if (cellText) {
          lastPeriod = detectPeriodFromText(cellText);
        }
        if (lastPeriod) {
          parentPeriods[c] = lastPeriod;
        }
      }
    }

    const usedCounts = new Map<string, number>();
    const result: string[] = [];
    for (let i = 0; i < maxCols; i++) {
      const resolved = getMergedHeaderText(i);
      const base = resolved || `Column_${i}`;
      const ownPeriod = detectPeriodFromText(base);
      const parentPeriod = parentPeriods[i];
      const label = (!ownPeriod && parentPeriod) ? `${parentPeriod} - ${base}` : base;
      const count = (usedCounts.get(label) || 0) + 1;
      usedCounts.set(label, count);
      result.push(count === 1 ? label : `${label} (${count})`);
    }
    return result;
  };

  const handleFiles = (file: File) => {
    setOriginalFileName(file.name);
    setIsProcessing(true);
    setProcessProgress(10);
    
    const reader = new FileReader();
    
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        const percent = Math.round((e.loaded / e.total) * 50) + 10; // First 60% is reading
        setProcessProgress(percent);
      }
    };

    reader.onload = (e) => {
      setProcessProgress(70);
      setTimeout(() => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const wb = XLSX.read(data, {type: 'array', cellStyles: true});
          setProcessProgress(85);
          
          const sn = wb.SheetNames[0];
          const ws = wb.Sheets[sn];
          const aoa = XLSX.utils.sheet_to_json(ws, {header: 1, defval: ""}) as any[][];

          if (aoa.length === 0) {
            showToast("File Excel rỗng!", "error");
            return;
          }

          setWorkbook(wb);
          setSheetName(sn);
          setRawDataAOA(aoa);

          // Find Headers
          let hIdx = -1;
          for (let i = 0; i < Math.min(20, aoa.length); i++) {
            const row = aoa[i];
            if (!row || !Array.isArray(row)) continue;
            
            const rowStr = removeAccents(row.join(' ').toLowerCase());
            const markers = ['ho va ten', 'ho ten', 'ten hs', 'hoc sinh', 'ma hs', 'mshs', 'nhan xet', 'diem', 'mon hoc', 'stt'];
            let score = 0;
            markers.forEach(m => {
              if (rowStr.includes(m)) score++;
            });
            
            // Strong indicators
            if (row.some(cell => typeof cell === 'string' && (cell.toLowerCase().includes('tên') || cell.toLowerCase().includes('họ và')))) {
              score += 3;
            }
            
            if (score >= 2) {
              hIdx = i;
              break;
            }
          }
          if (hIdx === -1) hIdx = 0;
          if (!aoa[hIdx] || aoa[hIdx].length === 0) {
            showToast("Không tìm thấy dòng tiêu đề hợp lệ trong file Excel!", "error");
            return;
          }
          setHeaderRowIndex(hIdx);

          const h = buildUniqueHeaders(aoa, hIdx, ws);
          setHeaders(h);
          setManualFirstNameCol("");
          setProcessProgress(95);

          const cleanFileName = removeAccents(file.name.toLowerCase());
          let detectedSubject = "Toán";
          const subjectKeywords: Record<string, string[]> = {
            "Toán": ["toan", "math", "toan hoc"],
            "Tiếng Việt": ["tieng viet", " tv ", "mon tv", "van", "tiengviet"],
            "Tin học": ["tin hoc", " tin ", "it", "informatics", "tinhoc"],
            "Tiếng Anh": ["tieng anh", " anh ", "english", " t.anh", "tienganh", "ta "],
            "Đạo đức": ["dao duc", " dd ", "daoduc"],
            "Tự nhiên và Xã hội": ["tu nhien", "tnxh", "tn&xh", "tu nhien xa hoi", "tn-xh"],
            "Khoa học": ["khoa hoc", " kh ", "khoahoc"],
            "Lịch sử và Địa lí": ["lich su", "dia li", "lsdl", "ls&dl", "ls-dl", "ls dl"],
            "Công nghệ": ["cong nghe", " cn ", "congnghe"],
            "Hoạt động trải nghiệm": ["hoat dong", "hdtn", "trai nghiem", "hdtnst", "hoatdongtrainghiem"],
            "Âm nhạc": ["am nhac", " an ", "amnhac"],
            "Mĩ thuật": ["mi thuat", " mt ", "mithuat"],
            "Giáo dục thể chất": ["the chat", "gdtc", "the duc", "thechat", "theduc"],
          };

          const detectFromStr = (str: string) => {
            let bestSub = null;
            let maxScore = -1;
            for (const [sub, keywords] of Object.entries(subjectKeywords)) {
              let score = 0;
              keywords.forEach(k => {
                const searchStr = k.trim();
                if (str.includes(searchStr)) {
                  // Reward longer matches and exact word matches
                  score += searchStr.length;
                  if (str === searchStr || str.includes(' ' + searchStr + ' ')) {
                    score += 10;
                  }
                }
              });
              if (score > maxScore && score > 0) {
                maxScore = score;
                bestSub = sub;
              }
            }
            return bestSub;
          };

          const fromName = detectFromStr(cleanFileName);
          if (fromName) {
            detectedSubject = fromName;
          } else {
            for (let i = 0; i < Math.min(20, aoa.length); i++) {
              const rowStr = removeAccents(aoa[i].join(' ').toLowerCase());
              const fromContent = detectFromStr(rowStr);
              if (fromContent) {
                detectedSubject = fromContent;
                break;
              }
            }
          }
          setSubject(detectedSubject);

          let detectedGrade = "general";
          const gradeMatch = cleanFileName.match(/(lop|khoi|k)\s*([12345])/);
          if (gradeMatch) {
            detectedGrade = gradeMatch[2];
          } else {
            for (let i = 0; i < Math.min(10, aoa.length); i++) {
              const rowStr = removeAccents(aoa[i].join(' ').toLowerCase());
              const m = rowStr.match(/(lop|khoi)\s*([12345])/);
              if (m) {
                detectedGrade = m[2];
                break;
              }
            }
          }
          const mapping = detectMappings(h);
          const savedStr = localStorage.getItem('report_helper_default_config');
          if (savedStr) {
            try {
              const saved = JSON.parse(savedStr);
              const hSet = new Set(h);
              if (saved.colMapping) {
                const sm = saved.colMapping;
                if (!mapping.name && sm.name && hSet.has(sm.name)) mapping.name = sm.name;
                if (!mapping.studentId && sm.studentId && hSet.has(sm.studentId)) mapping.studentId = sm.studentId;
                if (!mapping.gender && sm.gender && hSet.has(sm.gender)) mapping.gender = sm.gender;
                if (!mapping.teacher && sm.teacher && hSet.has(sm.teacher)) mapping.teacher = sm.teacher;
                
                (["GK1", "CK1", "GK2", "CK2"] as const).forEach(p => {
                  if (!mapping.periods[p].score && sm.periods[p]?.score && hSet.has(sm.periods[p].score)) mapping.periods[p].score = sm.periods[p].score;
                  if (!mapping.periods[p].level && sm.periods[p]?.level && hSet.has(sm.periods[p].level)) mapping.periods[p].level = sm.periods[p].level;
                  if (!mapping.periods[p].comment && sm.periods[p]?.comment && hSet.has(sm.periods[p].comment)) mapping.periods[p].comment = sm.periods[p].comment;
                });
              }
              if (detectedSubject === "Toán" && saved.subject) detectedSubject = saved.subject;
              if (detectedGrade === "general" && saved.gradeLevel) detectedGrade = saved.gradeLevel;
            } catch (e) {
              console.error("Error loading default config during upload", e);
            }
          }

          setGradeLevel(detectedGrade);
          setSubject(detectedSubject);
          setColMapping(mapping);

          const activePeriods = new Set<"GK1" | "CK1" | "GK2" | "CK2">();
          (["GK1", "CK1", "GK2", "CK2"] as const).forEach(p => {
            if (h.some(col => detectPeriodFromText(col) === p)) activePeriods.add(p);
          });
          if (cleanFileName.includes('gk1')) activePeriods.add("GK1");
          if (cleanFileName.includes('ck1') || cleanFileName.includes('hoc ky 1') || cleanFileName.includes('hoc ki 1')) activePeriods.add("CK1");
          if (cleanFileName.includes('gk2')) activePeriods.add("GK2");
          if (cleanFileName.includes('ck2') || cleanFileName.includes('hoc ky 2') || cleanFileName.includes('hoc ki 2')) activePeriods.add("CK2");
          if (activePeriods.size === 0) activePeriods.add("CK1");
          setSelectedPeriods(activePeriods);

          const students: StudentData[] = [];
          for (let i = hIdx + 1; i < aoa.length; i++) {
            const row = aoa[i];
            if (row.some(cell => cell !== "")) {
              let s: StudentData = {_rowIndex: i};
              h.forEach((col, colIndex) => {
                s[col] = row[colIndex] ?? "";
              });
              students.push(s);
            }
          }
          setStudentsData(students);
          setProcessProgress(100);
          const autoNotes = (Array.from(activePeriods) as Array<"GK1" | "CK1" | "GK2" | "CK2">)
            .filter(p => mapping.periods[p].comment)
            .map(p => `${p}: ${mapping.periods[p].comment}`);
          showToast(
            autoNotes.length > 0
              ? `Tải file thành công! Đã tự chọn cột nhận xét (${autoNotes.join(', ')})`
              : "Tải file thành công!"
          );
        } catch (err) {
          console.error(err);
          showToast("Lỗi đọc file Excel!", "error");
        } finally {
          setTimeout(() => {
            setIsProcessing(false);
            setProcessProgress(0);
          }, 500);
        }
      }, 500);
    };
    reader.readAsArrayBuffer(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  // Config Actions
  const detectMappings = (h: string[]) => {
    const PERIODS = ["GK1", "CK1", "GK2", "CK2"] as const;
    const mapping: any = {
      name: "", 
      studentId: "", 
      gender: "", 
      teacher: "",
      periods: {
        GK1: { score: "", level: "", comment: "" },
        CK1: { score: "", level: "", comment: "" },
        GK2: { score: "", level: "", comment: "" },
        CK2: { score: "", level: "", comment: "" },
      }
    };

    const emptyField = () => ({ col: "", val: -1 });
    const scores: any = {
      name: emptyField(),
      studentId: emptyField(),
      gender: emptyField(),
      teacher: emptyField(),
      generic: { score: emptyField(), level: emptyField(), comment: emptyField() },
      periods: {
        GK1: { score: emptyField(), level: emptyField(), comment: emptyField() },
        CK1: { score: emptyField(), level: emptyField(), comment: emptyField() },
        GK2: { score: emptyField(), level: emptyField(), comment: emptyField() },
        CK2: { score: emptyField(), level: emptyField(), comment: emptyField() },
      }
    };

    const getScore = (str: string, keywords: string[], baseBonus = 0) => {
      let max = -1;
      keywords.forEach(k => {
        if (str === k) max = Math.max(max, 25 + baseBonus);
        else if (str.startsWith(k + " ") || str.endsWith(" " + k) || str.includes(" " + k + " ")) max = Math.max(max, 18 + baseBonus);
        else if (str.includes(k)) max = Math.max(max, 12 + baseBonus);
      });
      return max;
    };

    const getCommentScore = (clean: string) => {
      const normalized = clean.replace(/[-_/.,:()]+/g, ' ').replace(/\s+/g, ' ').trim();
      const hasStrongComment = /(nhan xet|nhanxet|loi phe|\bnx\b|y kien)/.test(normalized);
      if (!hasStrongComment && /(muc dat|muc danh gia|xep loai|\bxl\b|diem)/.test(normalized)) {
        return -1;
      }
      const strong = getScore(normalized, ['noi dung nhan xet', 'nhan xet cua gv', 'nhan xet giao vien', 'nhan xet chung', 'nhan xet', 'nhanxet', 'loi phe', 'nx', 'y kien'], 10);
      if (strong > -1) return strong;
      const medium = getScore(normalized, ['noi dung danh gia', 'nhan xet danh gia', 'noi dung nx', 'danh gia'], 0);
      if (medium > -1) return medium;
      return normalized.includes('ghi chu') ? 5 : -1;
    };

    const getLevelScore = (clean: string) => {
      const normalized = clean.replace(/[-_/.,:()]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (/(nhan xet|nhanxet|loi phe|\bnx\b)/.test(normalized) && !/^muc\b/.test(normalized)) {
        return -1;
      }
      return getScore(normalized, ['muc dat duoc', 'muc dat', 'muc danh gia', 'xep loai', 'muc', 'xl', 'ket qua']);
    };

    const getScoreColScore = (clean: string) => {
      const normalized = clean.replace(/[-_/.,:()]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (/(nhan xet|nhanxet|loi phe|\bnx\b|ghi chu|muc|xep loai|\bxl\b)/.test(normalized)) {
        return -1;
      }
      const matched = getScore(normalized, ['diem ktdk', 'diem kiem tra', 'diem so', 'diem', 'ktdk', 'kiem tra', 'kt ck', 'kt gk']);
      if (matched > -1) return matched;
      return /\bkt\b/.test(normalized) ? 12 : -1;
    };

    let lastDetectedPeriod: "GK1" | "CK1" | "GK2" | "CK2" | null = null;

    h.forEach((col) => {
      const raw = col.toLowerCase().trim();
      const clean = removeAccents(raw);
      
      // 1. Detect Period from column name (including merged-row prefix)
      const periodInName = detectPeriodFromText(col);
      if (periodInName) lastDetectedPeriod = periodInName;

      // 2. Global Fields
      const normalizedClean = clean.replace(/[-_/.,:()]+/g, ' ').replace(/\s+/g, ' ').trim();
      const isExcludedFromName = /(ten lop|ten truong|ten mon|hoc ky|hoc ki|hoan thanh|ket qua|diem|nhan xet|\bnx\b|xep loai|\bxl\b|\bmuc\b|ghi chu|ngay sinh|gioi tinh)/.test(normalizedClean);
      let nScore = -1;
      if (!isExcludedFromName) {
        const fullNameScore = getScore(normalizedClean, ['ho va ten', 'ho ten', 'ho & ten', 'ten hoc sinh', 'ho ten hs', 'ten hs', 'hoten'], 20);
        if (fullNameScore > -1) {
          nScore = fullNameScore;
        } else if (/(^| )(ho dem|ho lot)( |$)/.test(normalizedClean)) {
          nScore = 15;
        } else if (normalizedClean === 'ho' || normalizedClean === 'ten' || normalizedClean === 'ten rieng' || normalizedClean === 'ten goi') {
          nScore = 10;
        }
      }
      if (nScore > scores.name.val) scores.name = { col, val: nScore };

      const iScore = getScore(clean, ['ma hoc sinh', 'ma so', 'mshs', 'id', 'ma hs', 'ma dinh danh', 'so hieu', 'stt', 'so thu tu']);
      if (iScore > scores.studentId.val) scores.studentId = { col, val: iScore };

      const gScore = getScore(clean, ['gioi tinh', 'nam/nu', 'phai', 'g.tinh', 'gt']);
      if (gScore > scores.gender.val) scores.gender = { col, val: gScore };

      const tScore = getScore(clean, ['giao vien', 'gvcn', 'gv', 'nguoi cham', 'thay/co', 'gv giang day']);
      if (tScore > scores.teacher.val) scores.teacher = { col, val: tScore };
      
      // 3. Period Specific Fields (and track generic untagged columns as fallback)
      const cScore = getCommentScore(clean);
      const lScore = getLevelScore(clean);
      const sScore = getScoreColScore(clean);

      const targetPeriod = periodInName || lastDetectedPeriod;
      if (targetPeriod) {
        if (cScore > scores.periods[targetPeriod].comment.val) scores.periods[targetPeriod].comment = { col, val: cScore };
        if (lScore > scores.periods[targetPeriod].level.val) scores.periods[targetPeriod].level = { col, val: lScore };
        if (sScore > scores.periods[targetPeriod].score.val) scores.periods[targetPeriod].score = { col, val: sScore };
      } else {
        if (cScore > scores.generic.comment.val) scores.generic.comment = { col, val: cScore };
        if (lScore > scores.generic.level.val) scores.generic.level = { col, val: lScore };
        if (sScore > scores.generic.score.val) scores.generic.score = { col, val: sScore };
      }
    });

    mapping.name = scores.name.col;
    mapping.studentId = scores.studentId.col;
    mapping.gender = scores.gender.col;
    mapping.teacher = scores.teacher.col;

    // Collect sole period-specific fallback only if there is literally 1 comment column total
    const matchedCommentCols = Array.from(new Set(
      [
        scores.generic.comment.col,
        ...PERIODS.map(p => scores.periods[p].comment.col)
      ].filter(Boolean)
    ));
    const singleFallbackComment = matchedCommentCols.length === 1 ? matchedCommentCols[0] : "";

    PERIODS.forEach(p => {
      mapping.periods[p].score = scores.periods[p].score.col || scores.generic.score.col;
      mapping.periods[p].level = scores.periods[p].level.col || scores.generic.level.col;
      mapping.periods[p].comment = scores.periods[p].comment.col || scores.generic.comment.col || singleFallbackComment;
    });

    return mapping;
  };

  const autoMap = () => {
    if (!headers.length) return;
    setColMapping(detectMappings(headers));
    showToast("Đã tự động ánh xạ lại các cột!");
  };

  const clearMappings = () => {
    setManualFirstNameCol("");
    setColMapping({
      name: "",
      studentId: "",
      gender: "",
      teacher: "",
      periods: {
        GK1: { score: "", level: "", comment: "" },
        CK1: { score: "", level: "", comment: "" },
        GK2: { score: "", level: "", comment: "" },
        CK2: { score: "", level: "", comment: "" },
      }
    });
    showToast("Đã xóa toàn bộ ánh xạ!");
  };

  const saveAsDefault = () => {
    localStorage.setItem('report_helper_default_config', JSON.stringify({
      subject,
      gradeLevel,
      colMapping
    }));
    showToast("Đã lưu cấu hình làm mặc định!");
  };

  const loadDefault = () => {
    const saved = localStorage.getItem('report_helper_default_config');
    if (saved) {
      try {
        const config = JSON.parse(saved);
        if (config.subject) setSubject(config.subject);
        if (config.gradeLevel) setGradeLevel(config.gradeLevel);
        if (config.colMapping) {
          // If we have headers, we should only apply mappings that exist in the current headers
          if (headers.length > 0) {
            const mapped = { ...config.colMapping };
            const hSet = new Set(headers);
            if (mapped.name && !hSet.has(mapped.name)) mapped.name = "";
            if (mapped.studentId && !hSet.has(mapped.studentId)) mapped.studentId = "";
            if (mapped.gender && !hSet.has(mapped.gender)) mapped.gender = "";
            if (mapped.teacher && !hSet.has(mapped.teacher)) mapped.teacher = "";
            
            (["GK1", "CK1", "GK2", "CK2"] as const).forEach(p => {
              if (mapped.periods[p].score && !hSet.has(mapped.periods[p].score)) mapped.periods[p].score = "";
              if (mapped.periods[p].level && !hSet.has(mapped.periods[p].level)) mapped.periods[p].level = "";
              if (mapped.periods[p].comment && !hSet.has(mapped.periods[p].comment)) mapped.periods[p].comment = "";
            });
            setColMapping(mapped);
          } else {
            setColMapping(config.colMapping);
          }
        }
        showToast("Đã tải cấu hình mặc định!");
      } catch (e) {
        showToast("Lỗi khi tải mặc định!", "error");
      }
    } else {
      showToast("Chưa có cấu hình mặc định nào được lưu!", "error");
    }
  };

  const processComments = () => {
    if (selectedPeriods.size === 0) {
      showToast("Vui lòng chọn ít nhất một kỳ đánh giá!", "error");
      return;
    }

    // Validation: Check if mapped columns exist in current headers; auto-select missing comment columns
    const hSet = new Set(headers);
    const autoDetected = headers.length > 0 ? detectMappings(headers) : null;
    const effectiveMapping = {
      ...colMapping,
      name: (colMapping.name && hSet.has(colMapping.name)) ? colMapping.name : (autoDetected?.name || colMapping.name),
      periods: {
        GK1: { ...colMapping.periods.GK1 },
        CK1: { ...colMapping.periods.CK1 },
        GK2: { ...colMapping.periods.GK2 },
        CK2: { ...colMapping.periods.CK2 },
      }
    };
    const autoSelectedNotes: string[] = [];
    const activePeriods = Array.from(selectedPeriods) as Array<"GK1" | "CK1" | "GK2" | "CK2">;
    activePeriods.forEach(p => {
      const pMap = effectiveMapping.periods[p];
      const detectedPeriod = autoDetected?.periods[p];
      if ((!pMap.comment || !hSet.has(pMap.comment)) && detectedPeriod?.comment && hSet.has(detectedPeriod.comment)) {
        pMap.comment = detectedPeriod.comment;
        autoSelectedNotes.push(`${p} → ${detectedPeriod.comment}`);
      }
      if ((!pMap.score || !hSet.has(pMap.score)) && detectedPeriod?.score && hSet.has(detectedPeriod.score)) {
        pMap.score = detectedPeriod.score;
      }
      if ((!pMap.level || !hSet.has(pMap.level)) && detectedPeriod?.level && hSet.has(detectedPeriod.level)) {
        pMap.level = detectedPeriod.level;
      }
    });
    if (autoSelectedNotes.length > 0 || effectiveMapping.name !== colMapping.name) {
      setColMapping(effectiveMapping);
    }

    const missing: string[] = [];
    if (!effectiveMapping.name) missing.push("Họ tên");
    else if (!hSet.has(effectiveMapping.name)) missing.push(`Họ tên (${effectiveMapping.name})`);

    activePeriods.forEach(p => {
      const pMap = effectiveMapping.periods[p];
      if (!pMap.comment) {
        missing.push(`Cột nhận xét cho ${p} chưa được chọn`);
        return;
      }
      if (pMap.score && !hSet.has(pMap.score)) missing.push(`${p} Điểm (${pMap.score})`);
      if (pMap.level && !hSet.has(pMap.level)) missing.push(`${p} Mức (${pMap.level})`);
      if (pMap.comment && !hSet.has(pMap.comment)) missing.push(`${p} Nhận xét (${pMap.comment})`);
    });

    if (missing.length > 0) {
      showToast(`Lỗi cấu hình cột: ${missing.join(", ")}`, "error");
      return;
    }

    const subjectData = subjectBank[subject] || subjectBank["Toán"] || ALL_SUBJECTS_BANK["Toán"];
    const bank = subjectData[gradeLevel] || subjectData["general"] || { excellent: [], good: [], fair: [], poor: [] };
    
    // Use a random offset for rotation to avoid the same distribution every time
    const randomOffset = Math.floor(Math.random() * 100);
    let missingWarnCount = 0;

    const newStudents = studentsData.map((s, idx) => {
      const name = String(s[effectiveMapping.name] || "").trim();
      if (!name || name.toLowerCase().includes('tổng')) return s;

      let updatedStudent = { ...s };
      let studentMissing = false;

      selectedPeriods.forEach(period => {
        const pMap = effectiveMapping.periods[period];
        if (!pMap.comment) return;

        let scoreStr = pMap.score ? String(s[pMap.score] ?? "").trim().replace(',', '.') : "";
        let levelStr = pMap.level ? String(s[pMap.level] ?? "").toUpperCase().trim() : "";
        
        const isMidTerm = period.startsWith("GK");
        if (autoLevel && pMap.level && !isMidTerm && scoreStr !== "") {
          const scoreValue = parseFloat(scoreStr);
          if (!isNaN(scoreValue)) {
            const autoLvl = scoreValue >= 7 ? 'T' : (scoreValue >= 5 ? 'H' : 'C');
            updatedStudent[pMap.level] = autoLvl;
            levelStr = autoLvl;
          }
        }

        const missingScore = Boolean(pMap.score) && scoreStr === "";
        const missingLevel = Boolean(pMap.level) && levelStr === "";
        if (missingScore || missingLevel) {
          updatedStudent[pMap.comment] = "";
          studentMissing = true;
          return;
        }

        let category: "excellent" | "good" | "fair" | "poor" = "good";
        
        if (scoreStr !== "" && !isNaN(parseFloat(scoreStr)) && !isMidTerm) {
          const score = parseFloat(scoreStr);
          if (score >= 9) category = "excellent";
          else if (score >= 7) category = "good";
          else if (score >= 5) category = "fair";
          else category = "poor";
        } else if (levelStr !== "") {
          if (levelStr === 'T' || levelStr.includes('TỐT') || levelStr === 'HTX') category = "excellent";
          else if (levelStr === 'H' || levelStr.includes('HOÀN THÀNH')) category = (idx + randomOffset) % 2 === 0 ? "good" : "fair";
          else if (levelStr === 'C' || levelStr.includes('CHƯA')) category = "poor";
        } else {
          category = (idx + randomOffset) % 3 === 0 ? "good" : "fair";
        }

        const variations = bank[category] || [];
        let comment = variations.length > 0 ? variations[(idx + randomOffset) % variations.length] : "";
        
        if (addQualities) {
          const qualCat: QualityLevel = (category === "excellent" || category === "good") ? "good" : (category === "fair" ? "fair" : "poor");
          
          const cVariations = qualityBank.competencies[qualCat] || [];
          const qVariations = qualityBank.qualities[qualCat] || [];
          
          const comp = cVariations.length > 0 ? cVariations[(idx + randomOffset) % cVariations.length] : "";
          const qual = qVariations.length > 0 ? qVariations[(idx + randomOffset) % qVariations.length] : "";
          
          comment = [comment, comp, qual].filter(Boolean).join(' ');
        }
        
        updatedStudent[pMap.comment] = comment;
      });

      if (studentMissing) missingWarnCount++;
      return updatedStudent;
    });

    setStudentsData(newStudents);
    setIsProcessed(true);
    const autoPrefix = autoSelectedNotes.length > 0 ? `Đã tự chọn cột (${autoSelectedNotes.join(', ')}) và ` : "Đã ";
    if (missingWarnCount > 0) {
      showToast(`${autoPrefix}tạo nhận xét (${newStudents.length} HS). Cảnh báo: ${missingWarnCount} HS chưa nhập đủ điểm/xếp loại!`, "error");
    } else {
      showToast(`${autoPrefix}tạo nhận xét cho ${newStudents.length} học sinh!`);
    }
  };

  const exportExcel = () => {
    if (!workbook || !sheetName) return;
    const executeExport = () => {
      const newData = [...rawDataAOA];
      
      studentsData.forEach(s => {
        const rIdx = s._rowIndex;
        
        // If filtering empty, check if we should skip updates for this row
        if (filterEmptyComments) {
          const hasAnyComment = Array.from(selectedPeriods).some(period => {
            const pMap = colMapping.periods[period];
            return String(s[pMap.comment] ?? "").trim().length > 0;
          });
          if (!hasAnyComment) return;
        }

        selectedPeriods.forEach(period => {
          const pMap = colMapping.periods[period];
          const commentIdx = headers.indexOf(pMap.comment);
          const levelIdx = headers.indexOf(pMap.level);

          if (commentIdx !== -1) {
            while (newData[rIdx].length <= commentIdx) newData[rIdx].push("");
            newData[rIdx][commentIdx] = s[pMap.comment];
          }

          if (levelIdx !== -1 && autoLevel && !period.startsWith("GK")) {
            while (newData[rIdx].length <= levelIdx) newData[rIdx].push("");
            newData[rIdx][levelIdx] = s[pMap.level];
          }
        });
      });

      const ws = workbook.Sheets[sheetName];
      XLSX.utils.sheet_add_aoa(ws, newData, {origin: "A1"});
      
      const lastDot = originalFileName.lastIndexOf('.');
      const fileName = lastDot !== -1 
        ? `${originalFileName.substring(0, lastDot)} - xong${originalFileName.substring(lastDot)}`
        : `${originalFileName} - xong.xlsx`;

      XLSX.writeFile(workbook, fileName);
      showToast("Đã tải file Excel!");
      setShowConfirm(null);
    };

    setShowConfirm({type: 'all', action: executeExport});
  };

  const exportCommentsOnly = () => {
    if (!studentsData.length || selectedPeriods.size === 0) return;

    const executeExport = () => {
      const periodList = Array.from(selectedPeriods);
      const exportHeaders = studentNameCols.secondCol
        ? ["STT", studentNameCols.mainLabel, studentNameCols.secondLabel]
        : ["STT", studentNameCols.mainLabel];
      periodList.forEach(p => {
        exportHeaders.push(`${p} - Điểm`);
        exportHeaders.push(`${p} - Nhận xét`);
      });

      const exportRows = studentsData
        .filter(s => {
          const name = getStudentDisplayName(s);
          if (!name || name.toLowerCase().includes('tổng')) return false;
          if (filterEmptyComments) {
            return periodList.some(p => {
              const pMap = colMapping.periods[p];
              if (getMissingPeriodFields(s, p).hasMissing) return false;
              return String(s[pMap.comment] ?? "").trim().length > 0;
            });
          }
          return true;
        })
        .map((s, idx) => {
          const row = studentNameCols.secondCol
            ? [idx + 1, s[studentNameCols.mainCol] ?? "", s[studentNameCols.secondCol] ?? ""]
            : [idx + 1, getStudentDisplayName(s)];
          periodList.forEach(p => {
            const pMap = colMapping.periods[p];
            const missingInfo = getMissingPeriodFields(s, p);
            row.push(s[pMap.score] ?? "");
            row.push(missingInfo.hasMissing ? "" : (s[pMap.comment] || ""));
          });
          return row;
        });
      
      const aoa = [exportHeaders, ...exportRows];
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Nhận xét");
      
      const fileName = `Danh sách nhận xét tổng hợp - ${subject}.xlsx`;
      XLSX.writeFile(wb, fileName);
      showToast("Đã xuất danh sách nhận xét riêng!");
      setShowConfirm(null);
    };

    setShowConfirm({type: 'comments', action: executeExport});
  };

  const copyAll = () => {
    if (selectedPeriods.size === 0) return;
    const period = Array.from(selectedPeriods)[0]; // Copy for the first selected period
    const pMap = colMapping.periods[period];
    
    const text = studentsData
      .filter(s => {
        const name = getStudentDisplayName(s);
        if (!name || name.toLowerCase().includes('tổng')) return false;
        if (filterEmptyComments) {
          if (getMissingPeriodFields(s, period).hasMissing) return false;
          return String(s[pMap.comment] ?? "").trim().length > 0;
        }
        return true;
      })
      .map(s => `${getStudentDisplayName(s)}:\t${getMissingPeriodFields(s, period).hasMissing ? "" : (s[pMap.comment] || "")}`)
      .join('\n');
    navigator.clipboard.writeText(text);
    showToast(`Đã copy nhận xét của ${period}!`);
  };

  const reset = () => {
    setRawDataAOA([]);
    setStudentsData([]);
    setOriginalFileName("");
    setIsProcessed(false);
  };

  const deleteStudent = (rowIndex: number) => {
    const target = studentsData.find(s => s._rowIndex === rowIndex);
    const name = target ? (getStudentDisplayName(target) || "Học sinh") : "Học sinh";
    if (window.confirm(`Xóa học sinh "${name}" khỏi danh sách?`)) {
      setStudentsData(prev => prev.filter(s => s._rowIndex !== rowIndex));
      showToast(`Đã xóa ${name} khỏi danh sách`);
    }
  };

  const clearAllComments = () => {
    if (window.confirm("Xóa tất cả nhận xét hiện tại của tất cả học sinh?")) {
      const newStudents = studentsData.map(s => {
        let updated = {...s};
        selectedPeriods.forEach(p => {
          const pMap = colMapping.periods[p];
          if (pMap.comment) updated[pMap.comment] = "";
        });
        return updated;
      });
      setStudentsData(newStudents);
      showToast("Đã xóa toàn bộ nhận xét!");
    }
  };

  const clearAllStudents = () => {
    if (window.confirm("Xóa toàn bộ danh sách học sinh hiện tại?")) {
      reset();
      showToast("Đã xóa toàn bộ danh sách!");
    }
  };

  const handleShuffleComments = () => {
    if (studentsData.length === 0 || selectedPeriods.size === 0) return;
    
    const subjectData = subjectBank[subject] || subjectBank["Toán"] || ALL_SUBJECTS_BANK["Toán"];
    const bank = subjectData[gradeLevel] || subjectData["general"] || { excellent: [], good: [], fair: [], poor: [] };
    const getRandom = (arr: string[]) => arr.length > 0 ? arr[Math.floor(Math.random() * arr.length)] : "";

    const newStudents = studentsData.map(s => {
      const name = String(s[colMapping.name] || "").trim();
      if (!name || name.toLowerCase().includes('tổng')) return s;

      let updatedStudent = { ...s };

      selectedPeriods.forEach(period => {
        const pMap = colMapping.periods[period];
        if (!pMap.comment) return;

        let scoreStr = pMap.score ? String(s[pMap.score] ?? "").trim().replace(',', '.') : "";
        let levelStr = pMap.level ? String(s[pMap.level] ?? "").toUpperCase().trim() : "";

        const missingScore = Boolean(pMap.score) && scoreStr === "";
        const missingLevel = Boolean(pMap.level) && levelStr === "";
        if (missingScore || missingLevel) {
          updatedStudent[pMap.comment] = "";
          return;
        }
        
        const isMidTerm = period.startsWith("GK");
        let category: "excellent" | "good" | "fair" | "poor" = "good";
        
        if (scoreStr !== "" && !isNaN(parseFloat(scoreStr)) && !isMidTerm) {
          const score = parseFloat(scoreStr);
          if (score >= 9) category = "excellent";
          else if (score >= 7) category = "good";
          else if (score >= 5) category = "fair";
          else category = "poor";
        } else if (levelStr !== "") {
          if (levelStr === 'T' || levelStr.includes('TỐT') || levelStr === 'HTX') category = "excellent";
          else if (levelStr === 'H' || levelStr.includes('HOÀN THÀNH')) category = Math.random() > 0.5 ? "good" : "fair";
          else if (levelStr === 'C' || levelStr.includes('CHƯA')) category = "poor";
        } else {
          category = Math.random() > 0.3 ? "good" : "fair";
        }

        let comment = getRandom(bank[category] || []);
        if (addQualities) {
          const qualCat: QualityLevel = (category === "excellent" || category === "good") ? "good" : (category === "fair" ? "fair" : "poor");
          const comp = getRandom(qualityBank.competencies[qualCat] || []);
          const qual = getRandom(qualityBank.qualities[qualCat] || []);
          comment = [comment, comp, qual].filter(Boolean).join(' ');
        }
        updatedStudent[pMap.comment] = comment;
      });

      return updatedStudent;
    });

    setStudentsData(newStudents);
    showToast("Đã trộn ngẫu nhiên nhận xét!");
  };

  const studentNameCols = useMemo(() => {
    if (!headers.length) return { mainCol: colMapping.name, mainLabel: 'Họ và Tên', secondCol: '', secondLabel: '' };
    const normalizedHeaders = headers.map(col =>
      removeAccents(col.toLowerCase()).replace(/[-_/.,:()]+/g, ' ').replace(/\s+/g, ' ').trim()
    );
    const isPlaceholderCol = (col: string) => /^Column_\d+$/.test(col);
    const hasRowValues = (col: string) => {
      if (!studentsData.length) return false;
      let nonEmpty = 0;
      for (let i = 0; i < Math.min(studentsData.length, 30); i++) {
        const val = String(studentsData[i][col] ?? "").trim();
        if (val !== "") nonEmpty++;
      }
      return nonEmpty > 0;
    };
    const looksLikeNamePart = (col: string, minWords = 1, maxWords = 4) => {
      let checked = 0;
      let textCount = 0;
      for (let i = 0; i < Math.min(studentsData.length, 25); i++) {
        const val = String(studentsData[i][col] ?? "").trim();
        if (!val) continue;
        checked++;
        if (/^[\d.,/\-\s]+$/.test(val)) continue;
        if (/^[A-Za-z]{1,2}$/.test(val)) continue;
        const words = val.split(/\s+/).length;
        if (words < minWords || words > maxWords) continue;
        if (/^[\p{L}\s'-]+$/u.test(val)) textCount++;
      }
      return checked > 0 && textCount / checked >= 0.6;
    };

    const fullNameIdx = normalizedHeaders.findIndex(n =>
      /(^| )(ho va ten|ho ten|ho & ten|ten hoc sinh|ho ten hs|ten hs|hoten)( |$)/.test(n)
    );
    const lastNameIdx = normalizedHeaders.findIndex(n =>
      /(^| )(ho dem|ho lot|ho)( |$)/.test(n) && !/(ten|hoc|lop|sinh|id|ma|stt)/.test(n)
    );
    const firstNameIdx = normalizedHeaders.findIndex((n, idx) =>
      idx !== fullNameIdx &&
      idx !== lastNameIdx &&
      (n === 'ten' || n === 'ten rieng' || n === 'ten goi')
    );

    const mappedPeriodCols = new Set<string>();
    (["GK1", "CK1", "GK2", "CK2"] as const).forEach(p => {
      const pm = colMapping.periods[p];
      if (pm.score) mappedPeriodCols.add(pm.score);
      if (pm.level) mappedPeriodCols.add(pm.level);
      if (pm.comment) mappedPeriodCols.add(pm.comment);
    });

    let mainIdx = -1;
    let secondIdx = -1;
    let secondLabel = '';

    // Respect manual user selection for main name column first
    if (colMapping.name && headers.includes(colMapping.name)) {
      mainIdx = headers.indexOf(colMapping.name);
    } else if (lastNameIdx !== -1 && firstNameIdx !== -1) {
      mainIdx = lastNameIdx;
    } else if (fullNameIdx !== -1) {
      mainIdx = fullNameIdx;
    } else if (lastNameIdx !== -1) {
      mainIdx = lastNameIdx;
    } else if (firstNameIdx !== -1) {
      mainIdx = firstNameIdx;
    } else {
      // Data-content fallback: scan first 6 non-period columns for Vietnamese full names (2–5 words)
      for (let i = 0; i < Math.min(headers.length, 6); i++) {
        const col = headers[i];
        const norm = normalizedHeaders[i];
        if (mappedPeriodCols.has(col)) continue;
        if (/(stt|ma hs|ma hoc sinh|mshs|ngay sinh|gioi tinh|diem|xep loai|\bxl\b|nhan xet|\bnx\b)/.test(norm)) continue;
        if (looksLikeNamePart(col, 2, 5)) {
          mainIdx = i;
          break;
        }
      }
    }

    // Second name column: manual override > explicit "Tên" column > merged VnEdu adjacent Column_*
    if (manualFirstNameCol === '__NONE__') {
      secondIdx = -1;
      secondLabel = '';
    } else if (manualFirstNameCol && headers.includes(manualFirstNameCol) && headers.indexOf(manualFirstNameCol) !== mainIdx) {
      secondIdx = headers.indexOf(manualFirstNameCol);
      secondLabel = isPlaceholderCol(manualFirstNameCol) ? 'Tên' : manualFirstNameCol;
    } else if (firstNameIdx !== -1 && firstNameIdx !== mainIdx) {
      secondIdx = firstNameIdx;
      secondLabel = headers[firstNameIdx];
    } else if (mainIdx !== -1 && mainIdx + 1 < headers.length) {
      const nextCol = headers[mainIdx + 1];
      if (!mappedPeriodCols.has(nextCol) && isPlaceholderCol(nextCol) && hasRowValues(nextCol) && looksLikeNamePart(nextCol, 1, 4)) {
        secondIdx = mainIdx + 1;
        secondLabel = 'Tên';
      }
    }

    const mainCol = mainIdx !== -1 ? headers[mainIdx] : colMapping.name;
    const mainLabel = mainCol && !isPlaceholderCol(mainCol) ? mainCol : 'Họ và Tên';
    const secondCol = secondIdx !== -1 ? headers[secondIdx] : '';

    return { mainCol, mainLabel, secondCol, secondLabel };
  }, [headers, colMapping, manualFirstNameCol, studentsData]);

  const getStudentDisplayName = useCallback((student: StudentData) => {
    const part1 = studentNameCols.mainCol ? String(student[studentNameCols.mainCol] ?? "").trim() : "";
    const part2 = studentNameCols.secondCol ? String(student[studentNameCols.secondCol] ?? "").trim() : "";
    if (part1 && part2 && part1 !== part2 && !part1.endsWith(part2)) {
      return `${part1} ${part2}`;
    }
    return part1 || part2;
  }, [studentNameCols]);

  const getMissingPeriodFields = useCallback((student: StudentData, period: "GK1" | "CK1" | "GK2" | "CK2") => {
    const pMap = colMapping.periods[period];
    const rawScore = pMap.score ? String(student[pMap.score] ?? "").trim() : "";
    const rawLevel = pMap.level ? String(student[pMap.level] ?? "").trim() : "";
    const missingScore = Boolean(pMap.score) && rawScore === "";
    const missingLevel = Boolean(pMap.level) && rawLevel === "";
    const scoreLabel = pMap.score || `KT ${period}`;
    const levelLabel = pMap.level || `XL ${period}`;
    return {
      rawScore,
      rawLevel,
      missingScore,
      missingLevel,
      hasMissing: missingScore || missingLevel,
      scoreLabel,
      levelLabel,
      labels: [
        ...(missingScore ? [scoreLabel] : []),
        ...(missingLevel ? [levelLabel] : [])
      ]
    };
  }, [colMapping]);

  const missingWarningSummary = useMemo(() => {
    let studentCount = 0;
    const fieldCounts: Record<string, number> = {};
    const activePeriods = (["GK1", "CK1", "GK2", "CK2"] as const).filter(p => selectedPeriods.has(p));

    studentsData.forEach(s => {
      const name = getStudentDisplayName(s);
      if (!name || name.toLowerCase().includes('tổng')) return;
      let studentHasMissing = false;
      activePeriods.forEach(period => {
        const info = getMissingPeriodFields(s, period);
        if (info.hasMissing) {
          studentHasMissing = true;
          info.labels.forEach(label => {
            fieldCounts[label] = (fieldCounts[label] || 0) + 1;
          });
        }
      });
      if (studentHasMissing) studentCount++;
    });

    return { studentCount, fieldCounts };
  }, [studentsData, selectedPeriods, getStudentDisplayName, getMissingPeriodFields]);

  const openEditModal = (student: StudentData) => {
    setEditingStudent(JSON.parse(JSON.stringify(student)));
  };

  const saveEditedStudent = () => {
    if (!editingStudent) return;
    const newStudents = [...studentsData];
    const idx = newStudents.findIndex(s => s._rowIndex === editingStudent._rowIndex);
    if (idx !== -1) {
      newStudents[idx] = editingStudent;
      setStudentsData(newStudents);
      showToast(`Đã cập nhật nhận xét cho ${getStudentDisplayName(editingStudent)}`);
    }
    setEditingStudent(null);
  };

  const openBankModal = () => {
    setBankSubject(subjectBank[subject] ? subject : (Object.keys(subjectBank)[0] || "Toán"));
    setBankGrade(gradeLevel);
    setEditingBankIndex(null);
    setEditingBankText('');
    setNewBankSentence('');
    setIsBankModalOpen(true);
  };

  const currentBankSentences = useMemo(() => {
    if (bankTab === 'subject') {
      return subjectBank[bankSubject]?.[bankGrade]?.[bankCategory] || [];
    }
    return qualityBank[bankQualityGroup][bankQualityLevel] || [];
  }, [bankTab, subjectBank, bankSubject, bankGrade, bankCategory, qualityBank, bankQualityGroup, bankQualityLevel]);

  const hasSpecificGradeBank = useMemo(() => {
    if (bankTab !== 'subject') return true;
    return Boolean(subjectBank[bankSubject]?.[bankGrade]);
  }, [bankTab, subjectBank, bankSubject, bankGrade]);

  const handleAddBankSentence = () => {
    const text = newBankSentence.trim();
    if (!text) return;
    if (bankTab === 'subject') {
      setSubjectBank(prev => {
        const nextSubject = { ...(prev[bankSubject] || {}) };
        const nextGrade = {
          excellent: [...(nextSubject[bankGrade]?.excellent || [])],
          good: [...(nextSubject[bankGrade]?.good || [])],
          fair: [...(nextSubject[bankGrade]?.fair || [])],
          poor: [...(nextSubject[bankGrade]?.poor || [])],
        };
        nextGrade[bankCategory] = [...nextGrade[bankCategory], text];
        nextSubject[bankGrade] = nextGrade;
        return { ...prev, [bankSubject]: nextSubject };
      });
    } else {
      setQualityBank(prev => ({
        ...prev,
        [bankQualityGroup]: {
          ...prev[bankQualityGroup],
          [bankQualityLevel]: [...(prev[bankQualityGroup][bankQualityLevel] || []), text],
        },
      }));
    }
    setNewBankSentence('');
    showToast("Đã thêm câu nhận xét mới!");
  };

  const handleSaveBankSentence = (idx: number) => {
    const text = editingBankText.trim();
    if (!text) return;
    if (bankTab === 'subject') {
      setSubjectBank(prev => {
        const nextSubject = { ...(prev[bankSubject] || {}) };
        const nextGrade = {
          excellent: [...(nextSubject[bankGrade]?.excellent || [])],
          good: [...(nextSubject[bankGrade]?.good || [])],
          fair: [...(nextSubject[bankGrade]?.fair || [])],
          poor: [...(nextSubject[bankGrade]?.poor || [])],
        };
        nextGrade[bankCategory] = nextGrade[bankCategory].map((item, i) => i === idx ? text : item);
        nextSubject[bankGrade] = nextGrade;
        return { ...prev, [bankSubject]: nextSubject };
      });
    } else {
      setQualityBank(prev => ({
        ...prev,
        [bankQualityGroup]: {
          ...prev[bankQualityGroup],
          [bankQualityLevel]: prev[bankQualityGroup][bankQualityLevel].map((item, i) => i === idx ? text : item),
        },
      }));
    }
    setEditingBankIndex(null);
    setEditingBankText('');
    showToast("Đã cập nhật câu nhận xét!");
  };

  const handleDeleteBankSentence = (idx: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa câu nhận xét này?")) return;
    if (bankTab === 'subject') {
      setSubjectBank(prev => {
        const nextSubject = { ...(prev[bankSubject] || {}) };
        const nextGrade = {
          excellent: [...(nextSubject[bankGrade]?.excellent || [])],
          good: [...(nextSubject[bankGrade]?.good || [])],
          fair: [...(nextSubject[bankGrade]?.fair || [])],
          poor: [...(nextSubject[bankGrade]?.poor || [])],
        };
        nextGrade[bankCategory] = nextGrade[bankCategory].filter((_, i) => i !== idx);
        nextSubject[bankGrade] = nextGrade;
        return { ...prev, [bankSubject]: nextSubject };
      });
    } else {
      setQualityBank(prev => ({
        ...prev,
        [bankQualityGroup]: {
          ...prev[bankQualityGroup],
          [bankQualityLevel]: prev[bankQualityGroup][bankQualityLevel].filter((_, i) => i !== idx),
        },
      }));
    }
    if (editingBankIndex === idx) {
      setEditingBankIndex(null);
      setEditingBankText('');
    }
    showToast("Đã xóa câu nhận xét!");
  };

  const handleCopyGeneralToGrade = () => {
    const general = subjectBank[bankSubject]?.general;
    if (!general) return;
    setSubjectBank(prev => ({
      ...prev,
      [bankSubject]: {
        ...(prev[bankSubject] || {}),
        [bankGrade]: JSON.parse(JSON.stringify(general)),
      },
    }));
    showToast(`Đã sao chép mẫu câu từ "Chung" sang Lớp ${bankGrade}!`);
  };

  const handleResetBank = () => {
    if (bankTab === 'subject') {
      if (!window.confirm("Khôi phục toàn bộ ngân hàng câu nhận xét môn học về mặc định? Các câu bạn đã sửa/thêm sẽ bị mất.")) return;
      setSubjectBank(getDefaultSubjectBank());
      showToast("Đã khôi phục ngân hàng câu môn học mặc định!");
    } else {
      if (!window.confirm("Khôi phục toàn bộ ngân hàng câu Năng lực & Phẩm chất ghép về mặc định?")) return;
      setQualityBank(getDefaultQualityBank());
      showToast("Đã khôi phục ngân hàng câu Năng lực & Phẩm chất mặc định!");
    }
    setEditingBankIndex(null);
    setEditingBankText('');
  };

  return (
    <div className="flex flex-col flex-grow">
      <main className="flex-grow flex flex-col gap-6">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-xl">
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-800 leading-tight">Nhận xét môn học tự động</h2>
              <p className="text-[11px] text-gray-400">Tùy chỉnh ngân hàng mẫu câu nhận xét trước hoặc sau khi tải file Excel</p>
            </div>
          </div>
          <button
            onClick={openBankModal}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-xs font-bold transition-all active:scale-95"
          >
            <Pencil size={14} />
            Chỉnh sửa câu nhận xét
          </button>
        </div>

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Step 1: Upload */}
          <section className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl shadow-blue-900/5 border border-white p-8 flex flex-col transition-all hover:shadow-2xl hover:shadow-blue-900/10 hover:translate-y-[-4px] duration-500">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white w-10 h-10 rounded-2xl flex items-center justify-center font-black shadow-lg shadow-blue-200">1</div>
              <h2 className="font-bold text-lg text-gray-800 tracking-tight">Tải bảng điểm Excel</h2>
            </div>
            
            {!originalFileName ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                  "flex-grow cursor-pointer border-2 border-dashed rounded-[1.5rem] flex flex-col items-center justify-center p-10 transition-all relative overflow-hidden",
                  isDragging 
                    ? "border-blue-500 bg-blue-50/50 scale-[1.02]" 
                    : "border-gray-200 bg-gray-50/50 hover:border-blue-400 hover:bg-blue-50/30"
                )}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFiles(f);
                    e.target.value = '';
                  }}
                />
                
                {isProcessing ? (
                  <div className="flex flex-col items-center gap-4 animate-in fade-in zoom-in duration-300">
                    <div className="relative">
                      <RefreshCw size={48} className="text-blue-600 animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-blue-800">
                        {processProgress}%
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-gray-700">Đang xử lý dữ liệu...</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Vui lòng đợi trong giây lát</p>
                    </div>
                    <div className="w-48 h-1.5 bg-gray-200 rounded-full overflow-hidden mt-2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${processProgress}%` }}
                        className="h-full bg-blue-600 rounded-full"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className={cn(
                      "p-4 rounded-full mb-4 transition-all duration-500",
                      isDragging ? "bg-blue-200 text-blue-700 scale-110" : "bg-blue-100 text-blue-600"
                    )}>
                      <Upload size={32} />
                    </div>
                    <p className="text-sm font-bold text-gray-700">Kéo thả file vào đây</p>
                    <p className="text-xs text-gray-400 mt-1">Hoặc click để chọn từ máy tính (.xlsx, .xls)</p>
                    
                    {isDragging && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 border-4 border-blue-500/20 pointer-events-none rounded-xl"
                      />
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="bg-green-100 text-green-600 p-2 rounded-lg flex-shrink-0">
                    <FileSpreadsheet size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-green-800 truncate">{originalFileName}</p>
                    <p className="text-xs text-green-600">{studentsData.length} học sinh</p>
                  </div>
                </div>
                <button onClick={reset} className="text-gray-400 hover:text-red-500 p-1">
                  <X size={18} />
                </button>
              </div>
            )}
          </section>

          {/* Step 2: Config */}
          <section className={cn(
            "bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl shadow-indigo-900/5 border border-white p-8 lg:col-span-2 flex flex-col gap-8 transition-all duration-500",
            !originalFileName && "opacity-50 pointer-events-none grayscale blur-[2px]"
          )}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white w-10 h-10 rounded-2xl flex items-center justify-center font-black shadow-lg shadow-indigo-200">2</div>
                <h2 className="font-bold text-lg text-gray-800 tracking-tight">Cấu hình & Tùy chọn</h2>
              </div>
              <button 
                onClick={processComments}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3.5 rounded-[1.25rem] font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-200 active:scale-95 group"
              >
                <Wand2 size={20} className="group-hover:rotate-12 transition-transform" />
                Tạo nhận xét tự động
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Subject & Grade */}
              <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 border-dashed flex flex-col gap-3">
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase mb-2">
                    <Book size={12} className="text-blue-500" />
                    Môn học
                  </label>
                  <select 
                    value={subject} 
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {Object.keys(subjectBank).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase mb-2">
                    <Users size={12} className="text-purple-500" />
                    Khối lớp
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["1", "2", "3", "4", "5", "general"].map(level => (
                      <button
                        key={level}
                        onClick={() => setGradeLevel(level)}
                        className={cn(
                          "px-2.5 py-1 rounded-md text-xs font-semibold border transition-all",
                          gradeLevel === level 
                            ? "bg-purple-600 border-purple-600 text-white shadow-sm"
                            : "bg-white border-gray-200 text-gray-500 hover:border-purple-200"
                        )}
                      >
                        {level === "general" ? "Chung" : `Lớp ${level}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Period & Toggles */}
              <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100 border-dashed flex flex-col gap-4">
                <div>
                  <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase mb-2">
                    <Calendar size={12} className="text-orange-500" />
                    Kỳ đánh giá (Đa chọn)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["GK1", "CK1", "GK2", "CK2"] as const).map((period) => (
                      <label 
                        key={period}
                        className={cn(
                          "flex items-center justify-between px-3 py-2 rounded-lg border cursor-pointer transition-all",
                          selectedPeriods.has(period) 
                            ? "bg-orange-50 border-orange-200 text-orange-700 shadow-sm" 
                            : "bg-white border-gray-100 text-gray-400 hover:border-orange-100"
                        )}
                      >
                        <span className="text-xs font-bold">{period}</span>
                        <input 
                          type="checkbox" 
                          className="w-3 h-3 rounded text-orange-500 border-gray-300 focus:ring-orange-400"
                          checked={selectedPeriods.has(period)}
                          onChange={(e) => {
                            const newSet = new Set(selectedPeriods);
                            if (e.target.checked) {
                              newSet.add(period);
                              if (headers.length > 0) {
                                const hSet = new Set(headers);
                                const cur = colMapping.periods[period];
                                if (!cur.comment || !hSet.has(cur.comment) || !cur.score || !cur.level) {
                                  const auto = detectMappings(headers).periods[period];
                                  setColMapping(prev => ({
                                    ...prev,
                                    periods: {
                                      ...prev.periods,
                                      [period]: {
                                        score: (prev.periods[period].score && hSet.has(prev.periods[period].score)) ? prev.periods[period].score : auto.score,
                                        level: (prev.periods[period].level && hSet.has(prev.periods[period].level)) ? prev.periods[period].level : auto.level,
                                        comment: (prev.periods[period].comment && hSet.has(prev.periods[period].comment)) ? prev.periods[period].comment : auto.comment,
                                      }
                                    }
                                  }));
                                }
                              }
                            } else {
                              newSet.delete(period);
                            }
                            setSelectedPeriods(newSet);
                          }}
                        />
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={autoLevel} 
                      onChange={e => setAutoLevel(e.target.checked)}
                      className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-xs text-gray-600 font-medium group-hover:text-blue-600 transition-colors cursor-help" title="Áp dụng cho CK1, CK2: >=7: T, >=5: H, <5: C">Tự điền cột Mức (T, H, C) từ Điểm số</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded text-purple-600 border-gray-300 focus:ring-purple-500"
                      checked={addQualities}
                      onChange={e => setAddQualities(e.target.checked)}
                    />
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-600 font-medium group-hover:text-purple-600 transition-colors">Ghép Năng lực & Phẩm chất</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Column Mapping Section */}
              <div className="md:col-span-2 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all">
                {/* Header with Tools */}
                <div className="bg-white px-4 py-3 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <LayoutGrid size={18} className="text-blue-600 flex-shrink-0" />
                    <h3 className="text-sm font-bold text-slate-700 uppercase tracking-tight">Cấu hình ánh xạ cột Excel</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button 
                      onClick={autoMap}
                      className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 text-[11px] font-bold rounded-lg border border-blue-200 transition-all active:scale-95 whitespace-nowrap"
                    >
                      <RefreshCw size={14} />
                      Tự động nhận diện
                    </button>
                    <button 
                      onClick={saveAsDefault}
                      className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 hover:bg-green-100 text-[11px] font-bold rounded-lg border border-green-200 transition-all active:scale-95 whitespace-nowrap"
                    >
                      <Save size={14} />
                      Lưu mặc định
                    </button>
                    <button 
                      onClick={loadDefault}
                      className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 text-[11px] font-bold rounded-lg border border-amber-200 transition-all active:scale-95 whitespace-nowrap"
                    >
                      <RotateCcw size={14} />
                      Tải mẫu
                    </button>
                    <button 
                      onClick={clearMappings}
                      className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 text-[11px] font-bold rounded-lg border border-red-200 transition-all active:scale-95 whitespace-nowrap"
                    >
                      <Trash2 size={14} />
                      Xóa
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-6">
                  {/* Student Name Column Mapping */}
                  {headers.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-4 w-1 bg-blue-500 rounded-full" />
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cột tên học sinh (Theo mẫu Excel)</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="min-w-0 flex flex-col gap-1.5">
                          <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                            <User size={11} />
                            Họ và tên / Họ đệm
                          </label>
                          <select
                            value={studentNameCols.mainCol}
                            onChange={(e) => setColMapping(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold outline-none focus:border-blue-400 transition-all truncate"
                          >
                            <option value="">-- Tự động / Chưa chọn --</option>
                            {headers.map(h => <option key={h} value={h}>{h}</option>)}
                          </select>
                          {studentsData.length > 0 && studentNameCols.mainCol && (
                            <div className="text-[11px] text-slate-600 bg-slate-50 border border-slate-100 rounded-md px-2 py-1 truncate">
                              Mẫu dòng 1: <b>{String(studentsData[0][studentNameCols.mainCol] || "—")}</b>
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex flex-col gap-1.5">
                          <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                            <User size={11} />
                            Cột Tên riêng (nếu Excel tách 2 cột)
                          </label>
                          <select
                            value={manualFirstNameCol || studentNameCols.secondCol}
                            onChange={(e) => setManualFirstNameCol(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold outline-none focus:border-blue-400 transition-all truncate"
                          >
                            <option value="">-- Tự động --</option>
                            <option value="__NONE__">-- Không dùng cột phụ --</option>
                            {headers.map(h => <option key={h} value={h}>{h}</option>)}
                          </select>
                          {studentsData.length > 0 && studentNameCols.secondCol && (
                            <div className="text-[11px] text-slate-600 bg-slate-50 border border-slate-100 rounded-md px-2 py-1 truncate">
                              Mẫu dòng 1: <b>{String(studentsData[0][studentNameCols.secondCol] || "—")}</b>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Period Mappings */}
                  {selectedPeriods.size > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-1 bg-orange-500 rounded-full" />
                          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cấu hình theo kỳ học</span>
                        </div>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
                          Tự động chọn cột nhận xét
                        </span>
                      </div>
                      <div className={cn(
                        "grid gap-4",
                        selectedPeriods.size <= 1 ? "grid-cols-1" : "grid-cols-1 xl:grid-cols-2"
                      )}>
                        {(["GK1", "CK1", "GK2", "CK2"] as const).filter(p => selectedPeriods.has(p)).map(period => (
                          <div key={period} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm min-w-0">
                            <div className="bg-orange-50/50 px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-2">
                              <span className="text-xs font-black text-orange-600">{period}</span>
                              <div className="flex items-center gap-2 min-w-0">
                                {studentsData.length > 0 && (
                                  <span className="text-[10px] text-slate-500 font-medium italic whitespace-nowrap">Xem mẫu dòng 1</span>
                                )}
                                {colMapping.periods[period].comment && <CheckCircle size={14} className="text-green-500 flex-shrink-0" />}
                              </div>
                            </div>
                            <div className="p-4 flex flex-col gap-3">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div className="min-w-0 flex flex-col gap-1.5">
                                  <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                                    <Type size={11} />
                                    Điểm số
                                  </label>
                                  <select 
                                    value={colMapping.periods[period].score} 
                                    onChange={e => setColMapping(prev => ({
                                      ...prev,
                                      periods: {
                                        ...prev.periods,
                                        [period]: { ...prev.periods[period], score: e.target.value }
                                      }
                                    }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold outline-none focus:border-orange-300 transition-all truncate"
                                  >
                                    <option value="">-- Chưa chọn --</option>
                                    {headers.map(h => <option key={h} value={h}>{h}</option>)}
                                  </select>
                                  {studentsData.length > 0 && (
                                    <div
                                      className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded-md px-2 py-1 truncate"
                                      title={colMapping.periods[period].score ? String(studentsData[0][colMapping.periods[period].score] ?? "") : ""}
                                    >
                                      {colMapping.periods[period].score ? String(studentsData[0][colMapping.periods[period].score] || "—") : "—"}
                                    </div>
                                  )}
                                </div>
                                <div className="min-w-0 flex flex-col gap-1.5">
                                  <label className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500 uppercase">
                                    <Trophy size={11} />
                                    Mức Đ.Giá
                                  </label>
                                  <select 
                                    value={colMapping.periods[period].level} 
                                    onChange={e => setColMapping(prev => ({
                                      ...prev,
                                      periods: {
                                        ...prev.periods,
                                        [period]: { ...prev.periods[period], level: e.target.value }
                                      }
                                    }))}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold outline-none focus:border-orange-300 transition-all truncate"
                                  >
                                    <option value="">-- Chưa chọn --</option>
                                    {headers.map(h => <option key={h} value={h}>{h}</option>)}
                                  </select>
                                  {studentsData.length > 0 && (
                                    <div
                                      className="text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded-md px-2 py-1 truncate"
                                      title={colMapping.periods[period].level ? String(studentsData[0][colMapping.periods[period].level] ?? "") : ""}
                                    >
                                      {colMapping.periods[period].level ? String(studentsData[0][colMapping.periods[period].level] || "—") : "—"}
                                    </div>
                                  )}
                                </div>
                                <div className="min-w-0 flex flex-col gap-1.5">
                                  <label className="flex items-center gap-1.5 text-[10px] font-bold text-blue-600 uppercase">
                                    <MessageSquare size={11} />
                                    Nhận xét
                                  </label>
                                  <select 
                                    value={colMapping.periods[period].comment} 
                                    onChange={e => setColMapping(prev => ({
                                      ...prev,
                                      periods: {
                                        ...prev.periods,
                                        [period]: { ...prev.periods[period], comment: e.target.value }
                                      }
                                    }))}
                                    className={cn(
                                      "w-full bg-blue-50/50 border border-blue-200 rounded-lg p-2 text-xs font-bold outline-none focus:border-blue-400 transition-all truncate",
                                      colMapping.periods[period].comment ? "text-blue-700" : "text-slate-400"
                                    )}
                                  >
                                    <option value="">-- Chưa chọn --</option>
                                    {headers.map(h => <option key={h} value={h}>{h}</option>)}
                                  </select>
                                  {studentsData.length > 0 && (
                                    <div
                                      className="text-[11px] text-blue-700/80 bg-blue-50/40 border border-blue-100 rounded-md px-2 py-1 truncate"
                                      title={colMapping.periods[period].comment ? String(studentsData[0][colMapping.periods[period].comment] ?? "") : ""}
                                    >
                                      {colMapping.periods[period].comment ? String(studentsData[0][colMapping.periods[period].comment] || "—") : "—"}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Hint if no file */}
                  {headers.length === 0 && (
                    <div className="py-12 text-center text-slate-400">
                      <p className="text-sm">Vui lòng tải file Excel ở Bước 1 để bắt đầu ánh xạ cột.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Data Table Section */}
        <AnimatePresence>
          {studentsData.length > 0 && (
            <motion.section 
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 20}}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col flex-grow min-h-[500px]"
            >
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold">3</div>
                  <h2 className="font-semibold text-gray-700">Dữ liệu học sinh</h2>
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-200">
                    {studentsData.length} HS
                  </span>
                  {missingWarningSummary.studentCount > 0 && (
                    <span
                      className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-300 flex items-center gap-1"
                      title={Object.entries(missingWarningSummary.fieldCounts).map(([k, v]) => `Chưa nhập ${k}: ${v} HS`).join(' | ')}
                    >
                      <AlertTriangle size={11} />
                      {missingWarningSummary.studentCount} HS chưa nhập {Object.keys(missingWarningSummary.fieldCounts).join(' / ')}
                    </span>
                  )}
                  <label className="flex items-center gap-2 cursor-pointer ml-4 group">
                    <input 
                      type="checkbox" 
                      checked={filterEmptyComments} 
                      onChange={e => setFilterEmptyComments(e.target.checked)}
                      className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-xs text-gray-500 group-hover:text-gray-700 transition-colors">Ẩn HS chưa có NX</span>
                  </label>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="flex items-center bg-white border border-red-100 rounded-xl overflow-hidden shadow-sm">
                    <button 
                      onClick={clearAllComments}
                      disabled={!isProcessed}
                      className="flex items-center justify-center gap-2 text-red-500 px-4 py-2 text-sm font-semibold hover:bg-red-50 disabled:opacity-50 transition-all border-r border-red-50"
                      title="Xóa tất cả nhận xét (giữ lại danh sách học sinh)"
                    >
                      <Trash2 size={16} />
                      Xóa nhận xét
                    </button>
                    <button 
                      onClick={clearAllStudents}
                      disabled={!originalFileName}
                      className="flex items-center justify-center text-red-600 px-2 py-2 hover:bg-red-100 disabled:opacity-50 transition-all"
                      title="Xóa toàn bộ học sinh và file đã tải"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={handleShuffleComments}
                    disabled={!isProcessed}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white border border-amber-200 text-amber-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-amber-50 disabled:opacity-50 transition-all"
                  >
                    <RotateCcw size={16} />
                    Trộn lại
                  </button>
                  <button 
                    onClick={copyAll}
                    disabled={!isProcessed}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-100 disabled:opacity-50 transition-all"
                  >
                    <Copy size={16} className="text-blue-500" />
                    Copy
                  </button>
                  <button 
                    onClick={exportCommentsOnly}
                    disabled={!isProcessed}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white border border-blue-200 text-blue-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-50 disabled:opacity-50 transition-all"
                  >
                    <FileSpreadsheet size={16} />
                    Xuất riêng nhận xét
                  </button>
                  <button 
                    onClick={exportExcel}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-green-700 transition shadow-lg shadow-green-100 active:scale-95"
                  >
                    <Download size={16} />
                    Lưu file
                  </button>
                </div>
              </div>

              <div className="overflow-auto table-container flex-grow relative">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-gray-50/80 backdrop-blur sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-4 border-b border-gray-100 font-bold text-gray-400 text-[10px] uppercase tracking-wider w-12 text-center">STT</th>
                      <th className="px-4 py-4 border-b border-gray-100 font-bold text-gray-400 text-[10px] uppercase tracking-wider min-w-[160px] whitespace-nowrap">{studentNameCols.mainLabel}</th>
                      {studentNameCols.secondCol && (
                        <th className="px-4 py-4 border-b border-gray-100 font-bold text-gray-400 text-[10px] uppercase tracking-wider min-w-[110px] whitespace-nowrap">{studentNameCols.secondLabel}</th>
                      )}
                      {((["GK1", "CK1", "GK2", "CK2"] as const).filter(p => selectedPeriods.has(p))).map(period => (
                        <th key={period} className="px-4 py-4 border-b border-gray-100 font-bold text-gray-400 text-[10px] uppercase tracking-wider min-w-[200px]">
                          Nhận xét {period}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {studentsData.map((s, idx) => {
                      const mainName = studentNameCols.mainCol ? String(s[studentNameCols.mainCol] ?? "").trim() : "";
                      const secondName = studentNameCols.secondCol ? String(s[studentNameCols.secondCol] ?? "").trim() : "";
                      const fullName = getStudentDisplayName(s);
                      if (fullName.toLowerCase().includes('tổng')) return null;
                      
                      // Skip if filtering empty and no comments in ANY selected period
                      if (filterEmptyComments) {
                        const hasAnyComment = Array.from(selectedPeriods).some(period => {
                          const pMap = colMapping.periods[period];
                          if (getMissingPeriodFields(s, period).hasMissing) return false;
                          return String(s[pMap.comment] ?? "").trim().length > 0;
                        });
                        if (!hasAnyComment) return null;
                      }

                      return (
                        <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                          <td className="px-6 py-4 text-gray-400 font-medium text-center">{idx + 1}</td>
                          <td className="px-4 py-4 font-semibold text-gray-700 group/name whitespace-nowrap">
                            {studentNameCols.secondCol ? (
                              <span>{mainName || "—"}</span>
                            ) : (
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span>{mainName || "—"}</span>
                                  <button 
                                    onClick={() => openEditModal(s)}
                                    className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-all opacity-0 group-hover/name:opacity-100"
                                    title="Chỉnh sửa chi tiết"
                                  >
                                    <Pencil size={14} />
                                  </button>
                                </div>
                                <button 
                                  onClick={() => deleteStudent(s._rowIndex)}
                                  className="opacity-0 group-hover/name:opacity-100 text-gray-300 hover:text-red-500 transition-all p-1"
                                  title="Xóa học sinh này khỏi danh sách"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            )}
                          </td>
                          {studentNameCols.secondCol && (
                            <td className="px-4 py-4 font-semibold text-gray-700 group/name whitespace-nowrap">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span>{secondName || "—"}</span>
                                  <button 
                                    onClick={() => openEditModal(s)}
                                    className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-all opacity-0 group-hover/name:opacity-100"
                                    title="Chỉnh sửa chi tiết"
                                  >
                                    <Pencil size={14} />
                                  </button>
                                </div>
                                <button 
                                  onClick={() => deleteStudent(s._rowIndex)}
                                  className="opacity-0 group-hover/name:opacity-100 text-gray-300 hover:text-red-500 transition-all p-1"
                                  title="Xóa học sinh này khỏi danh sách"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          )}
                          {((["GK1", "CK1", "GK2", "CK2"] as const).filter(p => selectedPeriods.has(p))).map(period => {
                            const pMap = colMapping.periods[period];
                            const missingInfo = getMissingPeriodFields(s, period);
                            const level = missingInfo.rawLevel;
                            const levelColor = level === 'T' ? 'bg-green-100 text-green-700 border-green-200' : (level === 'H' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : (level === 'C' ? 'bg-red-100 text-red-700 border-red-200' : 'bg-gray-100 text-gray-500 border-gray-200'));

                            return (
                              <td key={period} className={cn("px-4 py-4", missingInfo.hasMissing && "bg-amber-50/40")}>
                                <div className="flex flex-col gap-2 relative group">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="text-[10px] font-black text-gray-400">{period}:</span>
                                      {missingInfo.rawScore !== "" && <span className="text-[10px] font-bold text-blue-600">Đ: {missingInfo.rawScore}</span>}
                                      {level !== "" && <span className={cn("px-1.5 py-0.5 rounded text-[9px] font-bold border", levelColor)}>{level}</span>}
                                      {missingInfo.missingScore && (
                                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-300" title={`Chưa nhập ${missingInfo.scoreLabel}`}>
                                          <AlertTriangle size={10} />
                                          Chưa nhập {missingInfo.scoreLabel}
                                        </span>
                                      )}
                                      {missingInfo.missingLevel && (
                                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-red-100 text-red-700 border border-red-200" title={`Chưa nhập ${missingInfo.levelLabel}`}>
                                          <AlertTriangle size={10} />
                                          Chưa nhập {missingInfo.levelLabel}
                                        </span>
                                      )}
                                    </div>
                                    {!missingInfo.hasMissing && (
                                      <button 
                                        onClick={() => {
                                          const newS = [...studentsData];
                                          newS[idx] = {...newS[idx], [pMap.comment]: ""};
                                          setStudentsData(newS);
                                        }}
                                        className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all p-0.5"
                                        title={`Xóa nhận xét ${period}`}
                                      >
                                        <RotateCcw size={12} />
                                      </button>
                                    )}
                                  </div>
                                  {missingInfo.hasMissing ? (
                                    <div className="w-full h-16 border border-dashed border-amber-300 bg-amber-50/60 rounded-lg p-2 flex items-center justify-center text-center">
                                      <span className="text-[11px] font-medium text-amber-800 flex items-center gap-1.5">
                                        <AlertTriangle size={13} className="flex-shrink-0 text-amber-600" />
                                        Chưa nhập {missingInfo.labels.join(', ')} — Không hiển thị nhận xét.
                                      </span>
                                    </div>
                                  ) : (
                                    <textarea
                                      value={s[pMap.comment] || ""}
                                      onChange={(e) => {
                                        const newS = [...studentsData];
                                        newS[idx] = {...newS[idx], [pMap.comment]: e.target.value};
                                        setStudentsData(newS);
                                      }}
                                      placeholder={`Nhận xét ${period}...`}
                                      className={cn(
                                        "w-full border rounded-lg p-2 text-[11px] outline-none transition-all focus:ring-1 h-16 resize-none bg-white border-gray-100 focus:ring-blue-400 focus:border-blue-400",
                                        !s[pMap.comment] && "text-gray-400 italic"
                                      )}
                                    />
                                  )}
                                </div>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Confirmation Dialog */}
      <AnimatePresence>
        {showConfirm && (
          <>
            <motion.div 
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setShowConfirm(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.8, x: "-50%", y: "-40%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-1/2 left-1/2 z-[70] bg-white rounded-3xl shadow-2xl p-8 w-[90%] max-w-md border border-gray-100"
            >
              <motion.div 
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring" }}
                className="bg-blue-100 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto"
              >
                <Download size={32} />
              </motion.div>
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl font-bold text-gray-800 text-center mb-2"
              >
                Bạn muốn xuất file?
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="text-sm text-gray-500 text-center mb-8 leading-relaxed"
              >
                {showConfirm.type === 'all' 
                  ? "Hệ thống sẽ ghi đè nhận xét vào file Excel gốc của bạn. Hãy đảm bảo bạn đã kiểm tra kỹ nội dung."
                  : "Hệ thống sẽ tạo một file Excel mới chỉ chứa danh sách nhận xét đã tạo."}
              </motion.p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowConfirm(null)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all active:scale-95"
                >
                  Hủy
                </button>
                <button 
                  onClick={showConfirm.action}
                  className="flex-1 px-6 py-3 rounded-xl font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
                >
                  Đồng ý
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Edit Student Modal */}
      <AnimatePresence>
        {editingStudent && (
          <>
            <motion.div 
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setEditingStudent(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-40%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.8, x: "-50%", y: "-40%" }}
              className="fixed top-1/2 left-1/2 z-[70] bg-white rounded-3xl shadow-2xl p-0 w-[95%] max-w-2xl border border-gray-100 overflow-hidden"
            >
              <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-xl">
                    <Pencil size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-none">{getStudentDisplayName(editingStudent)}</h3>
                    <p className="text-blue-100 text-[10px] uppercase font-bold tracking-widest mt-1">Chỉnh sửa nhận xét môn {subject}</p>
                  </div>
                </div>
                <button onClick={() => setEditingStudent(null)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 max-h-[60vh] overflow-y-auto bg-gray-50/50">
                <div className="grid grid-cols-1 gap-6">
                  {(["GK1", "CK1", "GK2", "CK2"] as const).map(period => {
                    const pMap = colMapping.periods[period];
                    if (!pMap.comment || !selectedPeriods.has(period)) return null;
                    const missingInfo = getMissingPeriodFields(editingStudent, period);
                    
                    return (
                      <div key={period} className={cn(
                        "bg-white p-5 rounded-2xl border shadow-sm flex flex-col gap-3",
                        missingInfo.hasMissing ? "border-amber-300" : "border-gray-100"
                      )}>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                          <span className="text-xs text-gray-400 uppercase tracking-wider flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                            Kỳ học: {period}
                          </span>
                          <div className="flex flex-wrap items-center gap-2 text-[10px]">
                            {missingInfo.rawScore !== "" && <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100">Điểm: {missingInfo.rawScore}</span>}
                            {missingInfo.rawLevel !== "" && <span className="bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full border border-purple-100">Mức: {missingInfo.rawLevel}</span>}
                            {missingInfo.missingScore && (
                              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-300">
                                <AlertTriangle size={10} />
                                Chưa nhập {missingInfo.scoreLabel}
                              </span>
                            )}
                            {missingInfo.missingLevel && (
                              <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-2 py-0.5 rounded-full border border-red-200">
                                <AlertTriangle size={10} />
                                Chưa nhập {missingInfo.levelLabel}
                              </span>
                            )}
                          </div>
                        </div>
                        {missingInfo.hasMissing ? (
                          <div className="w-full h-32 p-4 border border-dashed border-amber-300 bg-amber-50/60 rounded-xl flex items-center justify-center text-center">
                            <span className="text-sm font-medium text-amber-800 flex items-center gap-2">
                              <AlertTriangle size={16} className="flex-shrink-0 text-amber-600" />
                              Chưa nhập {missingInfo.labels.join(', ')} — Không hiển thị nhận xét.
                            </span>
                          </div>
                        ) : (
                          <textarea
                            value={editingStudent[pMap.comment] || ""}
                            onChange={(e) => {
                              setEditingStudent({
                                ...editingStudent,
                                [pMap.comment]: e.target.value
                              });
                            }}
                            className="w-full h-32 p-4 border rounded-xl text-sm focus:ring-2 outline-none transition-all resize-none bg-gray-50 border-gray-200 focus:ring-blue-500/20 focus:border-blue-500"
                            placeholder={`Nhập nhận xét cho ${period}...`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 bg-white border-t border-gray-100 flex gap-3">
                <button 
                  onClick={() => setEditingStudent(null)}
                  className="flex-1 px-6 py-3 rounded-xl font-bold bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all active:scale-95 text-sm"
                >
                  Hủy bỏ
                </button>
                <button 
                  onClick={saveEditedStudent}
                  className="flex-1 px-6 py-3 rounded-xl font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2 text-sm"
                >
                  <Save size={18} />
                  Lưu thay đổi
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Comment Bank Editor Modal */}
      <AnimatePresence>
        {isBankModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBankModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-46%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-46%" }}
              className="fixed top-1/2 left-1/2 z-[70] bg-white rounded-3xl shadow-2xl w-[95%] max-w-4xl max-h-[88vh] flex flex-col border border-gray-100 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-indigo-600 px-6 py-4 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-xl">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Ngân hàng câu nhận xét</h3>
                    <p className="text-indigo-100 text-[11px]">Thêm, sửa hoặc xóa mẫu câu — tự động lưu trên trình duyệt này</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetBank}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/15 hover:bg-white/25 rounded-xl text-xs font-bold transition-colors"
                    title="Khôi phục mặc định"
                  >
                    <RotateCcw size={14} />
                    Mặc định
                  </button>
                  <button
                    onClick={() => setIsBankModalOpen(false)}
                    className="hover:bg-white/15 p-2 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Sub-tabs */}
              <div className="flex border-b border-gray-200 bg-gray-50 px-6">
                <button
                  onClick={() => {
                    setBankTab('subject');
                    setEditingBankIndex(null);
                    setEditingBankText('');
                  }}
                  className={cn(
                    "py-3.5 px-5 text-xs font-bold border-b-2 -mb-[1px] transition-all flex items-center gap-2",
                    bankTab === 'subject'
                      ? "border-indigo-600 text-indigo-700 bg-white"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  )}
                >
                  <Book size={14} />
                  Câu nhận xét theo môn học
                </button>
                <button
                  onClick={() => {
                    setBankTab('quality');
                    setEditingBankIndex(null);
                    setEditingBankText('');
                  }}
                  className={cn(
                    "py-3.5 px-5 text-xs font-bold border-b-2 -mb-[1px] transition-all flex items-center gap-2",
                    bankTab === 'quality'
                      ? "border-indigo-600 text-indigo-700 bg-white"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  )}
                >
                  <Users size={14} />
                  Năng lực & Phẩm chất ghép
                </button>
              </div>

              {/* Filters */}
              <div className="p-5 bg-gray-50/70 border-b border-gray-200 space-y-4">
                {bankTab === 'subject' ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Môn học</label>
                      <select
                        value={bankSubject}
                        onChange={(e) => {
                          setBankSubject(e.target.value);
                          setEditingBankIndex(null);
                        }}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      >
                        {Object.keys(subjectBank).map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Khối lớp</label>
                      <div className="flex flex-wrap gap-1.5">
                        {(["general", "1", "2", "3", "4", "5"] as const).map(lvl => (
                          <button
                            key={lvl}
                            onClick={() => {
                              setBankGrade(lvl);
                              setEditingBankIndex(null);
                            }}
                            className={cn(
                              "px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all",
                              bankGrade === lvl
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-gray-200 text-gray-600 hover:border-indigo-300"
                            )}
                          >
                            {lvl === 'general' ? 'Chung' : `Lớp ${lvl}`}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Mức đánh giá</label>
                      <select
                        value={bankCategory}
                        onChange={(e) => {
                          setBankCategory(e.target.value as 'excellent' | 'good' | 'fair' | 'poor');
                          setEditingBankIndex(null);
                        }}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      >
                        <option value="excellent">Xuất sắc / Tốt (≥9đ, T)</option>
                        <option value="good">Tốt / Khá (7–&lt;9đ, H)</option>
                        <option value="fair">Hoàn thành (5–&lt;7đ, H)</option>
                        <option value="poor">Chưa hoàn thành (&lt;5đ, C)</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Nhóm câu ghép</label>
                      <div className="flex gap-2">
                        {([
                          { key: 'competencies', label: 'Năng lực' },
                          { key: 'qualities', label: 'Phẩm chất' }
                        ] as const).map(item => (
                          <button
                            key={item.key}
                            onClick={() => {
                              setBankQualityGroup(item.key);
                              setEditingBankIndex(null);
                            }}
                            className={cn(
                              "flex-1 px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                              bankQualityGroup === item.key
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-gray-200 text-gray-600 hover:border-indigo-300"
                            )}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Mức đánh giá</label>
                      <div className="flex gap-2">
                        {([
                          { key: 'good', label: 'Tốt' },
                          { key: 'fair', label: 'Đạt / Khá' },
                          { key: 'poor', label: 'Cần cố gắng' }
                        ] as const).map(item => (
                          <button
                            key={item.key}
                            onClick={() => {
                              setBankQualityLevel(item.key);
                              setEditingBankIndex(null);
                            }}
                            className={cn(
                              "flex-1 px-3 py-2 rounded-xl text-xs font-bold border transition-all",
                              bankQualityLevel === item.key
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-white border-gray-200 text-gray-600 hover:border-indigo-300"
                            )}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {bankTab === 'subject' && bankGrade !== 'general' && !hasSpecificGradeBank && (
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-800">
                    <span className="flex items-center gap-2">
                      <AlertTriangle size={14} className="text-amber-600 flex-shrink-0" />
                      Môn <b>{bankSubject}</b> chưa có mẫu riêng cho <b>Lớp {bankGrade}</b> (hiện đang dùng chung mẫu <b>Chung</b>).
                    </span>
                    <button
                      onClick={handleCopyGeneralToGrade}
                      className="px-3 py-1 bg-white border border-amber-300 rounded-lg font-bold text-amber-800 hover:bg-amber-100 transition-colors"
                    >
                      Sao chép từ Chung để sửa riêng
                    </button>
                  </div>
                )}

                {/* Add new sentence */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newBankSentence}
                    onChange={(e) => setNewBankSentence(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddBankSentence();
                    }}
                    placeholder="Nhập câu nhận xét mới rồi nhấn Enter hoặc bấm Thêm..."
                    className="flex-grow bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                  <button
                    onClick={handleAddBankSentence}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 whitespace-nowrap"
                  >
                    <Plus size={15} />
                    Thêm câu
                  </button>
                </div>
              </div>

              {/* Sentences List */}
              <div className="flex-grow overflow-y-auto p-5 space-y-2.5 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Danh sách mẫu câu
                  </span>
                  <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-100">
                    {currentBankSentences.length} câu
                  </span>
                </div>

                {currentBankSentences.length === 0 ? (
                  <div className="py-10 text-center text-gray-400 border border-dashed border-gray-200 rounded-2xl">
                    <p className="text-xs">Chưa có mẫu câu nào cho mục này. Hãy thêm câu mới ở ô phía trên.</p>
                  </div>
                ) : (
                  currentBankSentences.map((sentence, idx) => (
                    <div
                      key={`${bankTab}-${bankSubject}-${bankGrade}-${bankCategory}-${bankQualityGroup}-${bankQualityLevel}-${idx}`}
                      className="flex items-start gap-3 p-3.5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:border-indigo-200 transition-all group"
                    >
                      <span className="text-[11px] font-bold text-gray-400 w-6 text-center pt-1 flex-shrink-0">
                        {idx + 1}.
                      </span>
                      {editingBankIndex === idx ? (
                        <div className="flex-grow flex flex-col gap-2">
                          <textarea
                            value={editingBankText}
                            onChange={(e) => setEditingBankText(e.target.value)}
                            className="w-full p-2.5 bg-white border border-indigo-300 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 outline-none resize-none h-20"
                            autoFocus
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => {
                                setEditingBankIndex(null);
                                setEditingBankText('');
                              }}
                              className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-gray-200 text-gray-600 hover:bg-gray-300"
                            >
                              Hủy
                            </button>
                            <button
                              onClick={() => handleSaveBankSentence(idx)}
                              className="px-3 py-1.5 rounded-lg text-[11px] font-bold bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1"
                            >
                              <Check size={13} />
                              Lưu
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="flex-grow text-xs text-gray-700 leading-relaxed pt-1">{sentence}</p>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <button
                              onClick={() => {
                                setEditingBankIndex(idx);
                                setEditingBankText(sentence);
                              }}
                              className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                              title="Chỉnh sửa câu này"
                            >
                              <Pencil size={14} />
                            </button>
                            <button
                              onClick={() => handleDeleteBankSentence(idx)}
                              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="Xóa câu này"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex justify-end">
                <button
                  onClick={() => setIsBankModalOpen(false)}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all active:scale-95"
                >
                  Đóng & áp dụng
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{opacity: 0, y: 50, scale: 0.9}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 50, scale: 0.9}}
            className={cn(
              "fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-6 py-3 rounded-2xl shadow-2xl border backdrop-blur-sm",
              toast.type === 'success' ? "bg-gray-900/90 text-white border-gray-800" : "bg-red-600 text-white border-red-500"
            )}
          >
            {toast.type === 'success' ? <FileCheck size={20} className="text-green-400" /> : <X size={20} />}
            <span className="text-sm font-semibold">{toast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
