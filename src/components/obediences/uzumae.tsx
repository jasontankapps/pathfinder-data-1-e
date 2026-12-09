import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Meditate on the sensations of starving to death in the snow; you need not actually be starving or in the snow to do so, but for each of these conditions you lack, you must deal 1d4 points of damage to yourself via self-flagellation."} basicBenefit={"Gain a +4 profane bonus on saving throws against cold-based effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/chill metal› 2/day",boon2:"‹spell/ice storm› 2/day",boon3:"‹spell/freezing sphere› 2/day"}}} type="oni_daimyo" />;
};

export default Info;
