BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS "HematologyReports" (
	"id"	INTEGER,
	"patient_name"	INTEGER NOT NULL,
	"age"	INTEGER,
	"sex"	TEXT,
	"referred_by"	TEXT,
	"specimen"	TEXT,
	"test_date"	TEXT,
	"reporting_date"	TEXT,
	"hemoglobin"	REAL,
	"esr"	REAL,
	"wbc_count"	REAL,
	"neutrophils"	REAL,
	"lymphocytes"	REAL,
	"monocytes"	REAL,
	"eosinophils"	REAL,
	"basophils"	REAL,
	"total_eosinophil"	REAL,
	"rbc_count"	REAL,
	"hct_pcv"	REAL,
	"mcv"	REAL,
	"mch"	REAL,
	"mchc"	REAL,
	"rdw_cv"	REAL,
	"rdw_sd"	REAL,
	"platelet_count"	REAL,
	"mpv"	REAL,
	"pdw"	REAL,
	"pct"	REAL,
	"plcr"	REAL,
	"plcc"	REAL,
	"patient_idd"	TEXT,
	PRIMARY KEY("id" AUTOINCREMENT)
);
CREATE TABLE IF NOT EXISTS Users (
                                                id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                username TEXT NOT NULL,
                                                password TEXT NOT NULL
                                            );
INSERT INTO "HematologyReports" ("id","patient_name","age","sex","referred_by","specimen","test_date","reporting_date","hemoglobin","esr","wbc_count","neutrophils","lymphocytes","monocytes","eosinophils","basophils","total_eosinophil","rbc_count","hct_pcv","mcv","mch","mchc","rdw_cv","rdw_sd","platelet_count","mpv","pdw","pct","plcr","plcc","patient_idd") VALUES (10,'Sahab Uddin',50,'Male','Dr. Mizanur Rahman','Blood','18-07-2025','19-07-2025',10.0,11.0,12.0,13.0,14.0,15.0,16.0,17.0,18.0,19.0,20.0,21.0,22.0,23.0,24.0,25.0,26.0,27.0,28.0,29.0,30.0,31.0,'104asf'),
 (11,'Sahab Uddin',53,'Male','Dr. Mizan','Blood','18-07-2025','18-07-2025',1.0,2.0,3.0,4.0,5.0,6.0,7.0,8.0,9.0,10.0,11.0,12.0,13.0,14.0,15.0,16.0,17.0,18.0,19.0,20.0,21.0,22.0,'1425552424'),
 (12,'Mst Rohe',22,'Female','Dr. Jabed Iqbal','Blood','18-07-2025','19-07-2025',7.0,8.0,9254874515.0,1.0,2.0,3.0,4.0,8.0,15.0,16.0,17.0,18.0,19.0,20.0,21.0,22.0,2300000.0,24.0,25.0,26.0,27.0,28.0,'4147124714'),
 (13,'Nayem',30,'Male','Dr. হেতেন','রক্ত','23-07-2025','23-07-2025',1.0,2.0,3.0,4.0,5.0,6.0,7.0,8.0,9.0,10.0,11.0,12.0,13.0,14.0,15.0,16.0,17.0,18.0,19.0,20.0,21.0,22.0,'14785'),
 (14,'Nayem',32,'Male','Dr. Jafor Bodda','রক্ত','23-07-2025','23-07-2025',1.0,2.0,34.0,44.0,5.0,6.0,7.0,8.0,9.0,10.0,11.0,12.0,13.0,14.0,15.0,16.0,17.0,18.0,19.0,20.0,21.0,22.0,'47514564651');
INSERT INTO "Users" ("id","username","password") VALUES (1,'admin','1234');
COMMIT;
