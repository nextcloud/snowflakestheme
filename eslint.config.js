/*!
 * SPDX-FileCopyrightText: Christian Wolf <github@christianwolf.email>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import { recommendedJavascript } from '@nextcloud/eslint-config'

export default [
	...recommendedJavascript,
	{
		name: 'Allow operators at the end of lines (Prettier)',
		rules: {
			'@stylistic/operator-linebreak': 'off'
		}
	},
	{
		name: 'Allow Space before function parameters (Prettier)',
		rules: {
			'@stylistic/space-before-function-paren': 'off'
		}
	},
]

