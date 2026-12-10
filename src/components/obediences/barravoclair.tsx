import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={121} basicObedience={"Practice breath control, holding your breath until you nearly pass out."} basicBenefit={"Gain a +4 profane bonus on checks to resist drowning and on saves against inhaled poisons."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/speak with dead› 1/day",icons1:["magic"],boon2:"‹spell/resurrection› 1/day",icons2:["magic"],boon3:"‹spell/soul bind› 1/day",icons3:["magic"]}}} type="kyton_demagogue" />;
};

export default Info;
