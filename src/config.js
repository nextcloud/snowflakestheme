/*!
 * SPDX-FileCopyrightText: 2023 Christian Wolf <github@christianwolf.email>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { createApp } from 'vue'
import UserSettings from './components/UserSettings/UserSettings.vue'

const app = createApp(UserSettings)
app.mixin({ methods: { t, n } })
app.mount('#config-snowflakestheme')
