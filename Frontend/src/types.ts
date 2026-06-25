// הגדרת מיקום חיתוך התמונה באחוזים (בשביל פיצ'ר ה-Pan בשלב 2)
export interface CropCoordinates {
  x: number; // מיקום אופקי (0 עד 100)
  y: number; // מיקום אנכי (0 עד 100)
}

// הגדרת המבנה של תמונה בודדת בתוך עמוד באלבום
export interface AlbumImage {
  id: string; // מזהה ייחודי קבוע לכל תמונה
  url: string; // קישור לתמונה (כרגע תמונות סטטיות מהאינטרנט)
  crop: CropCoordinates; // נתוני המיקום של הקרופ
}

// הגדרת המבנה של עמוד שלם באלבום
export interface AlbumPage {
  pageNumber: number; // מספר העמוד באלבום
  layoutType: string; // סוג הפריסה של הדף (למשל: תמונה אחת, קולאז' של 2 וכו')
  images: AlbumImage[]; // רשימת התמונות ששייכות לעמוד הזה
}

// המבנה הכללי והמלא של אלבום דיגיטלי חכם
export interface AlbumBlueprint {
  albumId: string; // מזהה ייחודי של האלבום
  title: string; // כותרת האלבום
  pages: AlbumPage[]; // מערך (רשימה) של כל העמודים באלבום
}
