// src/utils/generateCollegeKey.ts
export function generateCollegeKey(collegeName: string){
  const short = collegeName.replace(/[^A-Za-z]/g,'').slice(0,3).toUpperCase() || 'COL';
  const rand = Math.random().toString(36).slice(2,8).toUpperCase();
  return `CC-${short}-${rand}`;
}
