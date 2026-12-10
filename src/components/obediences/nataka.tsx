import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"Meditate within a ring of fire while periodically casting incense into the flames."} basicBenefit={"Gain a +4 profane bonus on saves against fire effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/flame blade› 2/day",icons1:["magic"],boon2:"‹feat/extended› ‹spell/cup of dust› 2/day",icons2:["magic"],boon3:"‹feat/maximized› ‹spell/fireball› 2/day",icons3:["magic"]}}} type="oni_daimyo" />;
};

export default Info;
