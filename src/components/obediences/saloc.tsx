import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={16} basicObedience={"Spend at least 1 hour observing a crowded public place and help the first person you see fail or err. This may be mundane, such as assisting a shopkeep in her accounting, or dire, as in helping a failed pickpocket escape the town guard."} basicBenefit={"Gain 5 temporary ranks in a skill you do not currently have any ranks in. These bonus skill ranks vanish after 24 hours."} benefitIcons={["boost"]} monitor={{simple:{boon1:"**Disciplined Educator (Sp)** ‹spell/forbid action› 3/day, ‹spell/bestow insight› 2/day, or ‹spell/remove curse› 1/day",icons1:["magic"],boon2:"**Elder's Insight (Su)** While preparing your spells, you can treat yourself as one ‹rule/age« category› older than your true age for the next 24 hours, temporarily gaining all the ability score bonuses and penalties associated with your emulated age.",icons2:[],boon3:"**Cosmic Appeal (Sp)** You can cast ‹spell/raise dead› once per day. You cannot use this ability on the same creature more than once.",icons3:["down","magic"]}}} />;
};

export default Info;
