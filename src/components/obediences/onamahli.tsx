import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Spend 1 hour using cosmetics, scarification, or other means to decorate the left side of your body differently from your right side."} basicBenefit={"Gain a +4 profane bonus on saving throws against charm effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹feat/extended› ‹spell/mirror image› 1/day",icons1:["magic"],boon2:"‹spell/insanity› 1/day",icons2:["magic"],boon3:"‹spell/divide mind› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
