import { pool } from '../config/db.js';
const fields = 'id, name, role, available, updated_at AS updatedAt';
export async function listMembers(req,res,next) {
  try { const [rows]=await pool.query(`SELECT ${fields} FROM members ORDER BY name`); res.json(rows); } catch(e){next(e);}
}
export async function getMember(req,res,next) {
  try { const [rows]=await pool.execute(`SELECT ${fields} FROM members WHERE id=?`,[req.params.id]);
    if(!rows.length)return res.status(404).json({error:'Member not found'}); res.json(rows[0]); } catch(e){next(e);}
}
export async function updateMember(req,res,next) {
  const id=Number(req.params.id);
  if(!Number.isInteger(id)||id<1)return res.status(400).json({error:'Member ID must be a positive integer'});
  if(typeof req.body?.available!=='boolean')return res.status(400).json({error:'available must be a boolean'});
  try { const [result]=await pool.execute('UPDATE members SET available=? WHERE id=?',[req.body.available,id]);
    if(!result.affectedRows)return res.status(404).json({error:'Member not found'});
    const [rows]=await pool.execute(`SELECT ${fields} FROM members WHERE id=?`,[id]); res.json(rows[0]); } catch(e){next(e);}
}
