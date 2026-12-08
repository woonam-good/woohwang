const {setup}=require('./audit.cjs'),fs=require('fs');const a=setup();
const draws=a.run(`Array.from({length:200},()=>{const l=createRotatingThreeByThreeLadder();return {team1:ladderPlayers.filter((p,i)=>l.results[i]==='1'),team2:ladderPlayers.filter((p,i)=>l.results[i]==='2')};})`);
const key=t=>[...t].sort().join(',');let exact=0,same=0;const combinations={};
draws.forEach((d,i)=>{const h=d.team1.includes('혜빈')?d.team1:d.team2;const k=key(h.filter(p=>p!=='혜빈'));combinations[k]=(combinations[k]||0)+1;if(i){if(key(d.team1)===key(draws[i-1].team1))exact++;if(key(d.team1)===key(draws[i-1].team1)||key(d.team1)===key(draws[i-1].team2))same++;}});
const report={draws:200,transitions:199,hyeTeam1:draws.filter(d=>d.team1.includes('혜빈')).length,exactConsecutive:exact,sameCompositionConsecutive:same,hyePartners:combinations,results:draws};fs.writeFileSync('tests/random-200-results.json',JSON.stringify(report,null,2));console.log(JSON.stringify({...report,results:undefined},null,2));
