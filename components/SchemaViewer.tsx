
import React from 'react';

const schemaCode = `
// Prisma Schema Definition
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum StorePlan {
  PREMIUM_PLUS  // 特上
  PREMIUM       // 上位
  STANDARD      // 通常
  FREE          // 無料
}

model Store {
  id          String      @id @default(cuid())
  name        String
  genre       String
  area        String
  address     String
  plan        StorePlan   @default(FREE)
  rating      Float       @default(0)
  description String?     @db.Text
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  
  casts       Cast[]
  coupons     Coupon[]
  blogs       Blog[]
  accessLogs  AccessLog[]
}

model Cast {
  id        String   @id @default(cuid())
  storeId   String
  name      String
  age       Int?
  height    Int?
  imageUrl  String?
  store     Store    @relation(fields: [storeId], references: [id])
}

model AccessLog {
  id        String   @id @default(uuid())
  storeId   String
  path      String
  ipAddress String?
  timestamp DateTime @default(now())
  store     Store    @relation(fields: [storeId], references: [id])
}
`;

export const SchemaViewer: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 p-6 rounded-xl overflow-auto shadow-2xl border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <i className="fas fa-database text-blue-400"></i>
          Step 1: データベース設計 (Prisma)
        </h3>
        <span className="bg-blue-900 text-blue-200 text-xs px-2 py-1 rounded">PostgreSQL</span>
      </div>
      <pre className="text-sm font-mono leading-relaxed">
        {schemaCode}
      </pre>
    </div>
  );
};
