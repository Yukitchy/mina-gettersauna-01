/* 本番と同じドメインなので、試しに付けた○△×や記録が本番に書き込まれないよう保存先を別キーへ逃がす（読むのは本番の続きから） */
{const P='slideanim:',S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;
S.getItem=function(k){const v=g.call(this,P+k);return v!==null?v:g.call(this,k)};
S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}}
