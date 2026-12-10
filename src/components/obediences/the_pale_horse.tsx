import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={15} basicObedience={"Perform hard labor for at least 1 hour while focusing on your shortcomings and how to overcome them."} basicBenefit={"Gain a +4 insight bonus on saves against death effects and effects that would cause you to become fatigued."} benefitIcons={["def"]} monitor={{simple:{boon1:"**Stalwart Rider (Sp)** ‹spell/lock gaze› 3/day, ‹spell/align weapon› 2/day, or ‹spell/phantom steed› 1/day",icons1:["magic"],boon2:"**The Will Endures (Ex)** Your grim determination leaves you unusually resistant to injury. Each day, you gain a number of ‹rule/temporary hit points› equal to your Wisdom modifier plus your total number of Hit Dice. These temporary hit points remain for 24 hours.",icons2:[],boon3:"**Peerless Defender (Sp)** You can cast ‹spell/transformation› 3/day.",icons3:["magic"]}}} />;
};

export default Info;
