import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Find two similar creatures of any type (animals, insects, people, etc.) and make them fight to the death."} basicBenefit={"Gain a +2 profane bonus to your CMD."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/summon nature's ally III› 1/day",icons1:["magic"],boon2:"‹spell/greater teleport› 1/day",icons2:["magic"],boon3:"‹spell/summon monster IX› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;
