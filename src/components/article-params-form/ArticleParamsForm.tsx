import { FormEvent, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	onApply: (params: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ onApply }: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const [formParams, setFormParams] =
		useState<ArticleStateType>(defaultArticleState);
	const asideRef = useRef<HTMLElement>(null);

	const handleArrowClick = () => {
		setIsOpen(!isOpen);
	};

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onApply(formParams);
	};

	const handleReset = () => {
		setFormParams(defaultArticleState);
		onApply(defaultArticleState);
	};

	useEffect(() => {
		if (!isOpen) return;

		const handleOutsideClick = (event: MouseEvent) => {
			if (
				asideRef.current &&
				!asideRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleOutsideClick);

		return () => {
			document.removeEventListener('mousedown', handleOutsideClick);
		};
	}, [isOpen]);

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={handleArrowClick} />
			<aside
				ref={asideRef}
				className={clsx(styles.container, {
					[styles.container_open]: isOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Select
						title='шрифт'
						selected={formParams.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(fontFamilyOption) =>
							setFormParams({ ...formParams, fontFamilyOption })
						}
					/>

					<RadioGroup
						title='размер шрифта'
						name='font-size'
						options={fontSizeOptions}
						selected={formParams.fontSizeOption}
						onChange={(fontSizeOption) =>
							setFormParams({ ...formParams, fontSizeOption })
						}
					/>

					<Select
						title='цвет шрифта'
						selected={formParams.fontColor}
						options={fontColors}
						onChange={(fontColor) =>
							setFormParams({ ...formParams, fontColor })
						}
					/>

					<Separator />

					<Select
						title='цвет фона'
						selected={formParams.backgroundColor}
						options={backgroundColors}
						onChange={(backgroundColor) =>
							setFormParams({ ...formParams, backgroundColor })
						}
					/>

					<Select
						title='ширина контента'
						selected={formParams.contentWidth}
						options={contentWidthArr}
						onChange={(contentWidth) =>
							setFormParams({ ...formParams, contentWidth })
						}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
