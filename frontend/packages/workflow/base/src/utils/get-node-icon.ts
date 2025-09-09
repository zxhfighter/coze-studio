/*
 * Copyright 2025 coze-dev Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { StandardNodeType } from '../types';
import iconWorkflow from '../assets/icons/icon-workflow.jpg';
import iconVideoGeneration from '../assets/icons/icon-video-generation.jpg';
import iconVideoFrameExtractor from '../assets/icons/icon-video-frame-extractor.jpg';
import iconVideoAudioExtractor from '../assets/icons/icon-video-audio-extractor.jpg';
import iconVariable from '../assets/icons/icon-variable.jpg';
import iconVariableMerge from '../assets/icons/icon-variable-merge.jpg';
import iconVariableAssign from '../assets/icons/icon-variable-assign.jpg';
import iconUpdateMessage from '../assets/icons/icon-update-message.jpg';
import iconUpdateConversation from '../assets/icons/icon-update-conversation.jpg';
import iconTriggerUpsert from '../assets/icons/icon-trigger-upsert.jpg';
import iconTriggerRead from '../assets/icons/icon-trigger-read.jpg';
import iconTriggerDelete from '../assets/icons/icon-trigger-delete.jpg';
import iconText from '../assets/icons/icon-text.jpg';
import iconStart from '../assets/icons/icon-start.jpg';
import iconSceneVariable from '../assets/icons/icon-scene-variable.jpg';
import iconSceneChat from '../assets/icons/icon-scene-chat.jpg';
import iconQuestion from '../assets/icons/icon-question.jpg';
import iconQueryConversationList from '../assets/icons/icon-query-conversation-list.jpg';
import iconPlugin from '../assets/icons/icon-plugin.jpg';
import iconLLM from '../assets/icons/icon-llm.jpg';
import iconIntent from '../assets/icons/icon-intent.jpg';
import iconInput from '../assets/icons/icon-input.jpg';
import iconCondition from '../assets/icons/icon-condition.jpg';
import iconCode from '../assets/icons/icon-code.jpg';
import iconDatabase from '../assets/icons/icon-database.jpg';
import iconEnd from '../assets/icons/icon-end.jpg';
import iconOutput from '../assets/icons/icon-output.jpg';
import iconBatch from '../assets/icons/icon-batch.jpg';
import iconBreak from '../assets/icons/icon-break.jpg';
import iconContinue from '../assets/icons/icon-continue.jpg';
import iconImageGenerate from '../assets/icons/icon-image-generate.jpg';
import iconDataset from '../assets/icons/icon-dataset.jpg';
import iconDatasetWrite from '../assets/icons/icon-dataset-write.jpg';
import iconLTM from '../assets/icons/icon-ltm.jpg';
import iconLoop from '../assets/icons/icon-loop.jpg';
import iconLoopSetVariable from '../assets/icons/icon-loop-set-variable.jpg';
import iconHttp from '../assets/icons/icon-http.jpg';
import iconImageflow from '../assets/icons/icon-imageflow.jpg';
import iconCreateConversation from '../assets/icons/icon-create-conversation.jpg';
import iconDeleteConversation from '../assets/icons/icon-delete-conversation.jpg';
import iconClearContext from '../assets/icons/icon-clear-context.jpg';
import iconQueryConversationHistory from '../assets/icons/icon-query-conversation-history.jpg';
import iconDatabaseQuery from '../assets/icons/icon-database-query.jpg';
import iconDatabaseDelete from '../assets/icons/icon-database-delete.jpg';
import iconDatabaseCreate from '../assets/icons/icon-database-create.jpg';
import iconDatabaseUpdate from '../assets/icons/icon-database-update.jpg';
import iconJsonParser from '../assets/icons/icon-json-parser.jpg';
import iconJsonStringify from '../assets/icons/icon-json-stringify.jpg';
import iconImageCanvas from '../assets/icons/icon-image-canvas.jpg';
import iconReference from '../assets/icons/icon-image-reference.jpg';
import iconDatasetDelete from '../assets/icons/icon-dataset-delete.jpg';
import iconCreateMessage from '../assets/icons/icon-create-message.jpg';
import iconDeleteMessage from '../assets/icons/icon-delete-message.jpg';
import iconQueryMessageList from '../assets/icons/icon-query-message-list.jpg';

const NODE_ICON_MAP = {
  [StandardNodeType.Start]: iconStart,
  [StandardNodeType.End]: iconEnd,
  [StandardNodeType.LLM]: iconLLM,
  [StandardNodeType.Api]: iconPlugin,
  [StandardNodeType.Input]: iconInput,
  [StandardNodeType.Code]: iconCode,
  [StandardNodeType.If]: iconCondition,
  [StandardNodeType.Database]: iconDatabase,
  [StandardNodeType.Output]: iconOutput,
  [StandardNodeType.Variable]: iconVariable,
  [StandardNodeType.VariableAssign]: iconVariableAssign,
  [StandardNodeType.SubWorkflow]: iconWorkflow,
  [StandardNodeType.Text]: iconText,
  [StandardNodeType.ImageGenerate]: iconImageGenerate,
  [StandardNodeType.ImageReference]: iconReference,
  [StandardNodeType.Batch]: iconBatch,
  [StandardNodeType.Break]: iconBreak,
  [StandardNodeType.Continue]: iconContinue,
  [StandardNodeType.Question]: iconQuestion,
  [StandardNodeType.Intent]: iconIntent,
  [StandardNodeType.LTM]: iconLTM,
  [StandardNodeType.Loop]: iconLoop,
  [StandardNodeType.LoopSetVariable]: iconLoopSetVariable,
  [StandardNodeType.Http]: iconHttp,
  [StandardNodeType.Imageflow]: iconImageflow,
  [StandardNodeType.SceneChat]: iconSceneChat,
  [StandardNodeType.SceneVariable]: iconSceneVariable,
  [StandardNodeType.VideoGeneration]: iconVideoGeneration,
  [StandardNodeType.VariableMerge]: iconVariableMerge,
  [StandardNodeType.CreateConversation]: iconCreateConversation,
  [StandardNodeType.DeleteConversation]: iconDeleteConversation,
  [StandardNodeType.QueryConversationList]: iconQueryConversationList,
  [StandardNodeType.QueryConversationHistory]: iconQueryConversationHistory,
  [StandardNodeType.ClearContext]: iconClearContext,
  [StandardNodeType.UpdateConversation]: iconUpdateConversation,
  [StandardNodeType.QueryMessageList]: iconQueryMessageList,
  [StandardNodeType.DatabaseQuery]: iconDatabaseQuery,
  [StandardNodeType.DatabaseDelete]: iconDatabaseDelete,
  [StandardNodeType.DatabaseCreate]: iconDatabaseCreate,
  [StandardNodeType.DatabaseUpdate]: iconDatabaseUpdate,
  [StandardNodeType.TriggerDelete]: iconTriggerDelete,
  [StandardNodeType.TriggerRead]: iconTriggerRead,
  [StandardNodeType.TriggerUpsert]: iconTriggerUpsert,
  [StandardNodeType.JsonParser]: iconJsonParser,
  [StandardNodeType.JsonStringify]: iconJsonStringify,
  [StandardNodeType.ImageCanvas]: iconImageCanvas,
  [StandardNodeType.VideoAudioExtractor]: iconVideoAudioExtractor,
  [StandardNodeType.VideoFrameExtractor]: iconVideoFrameExtractor,
  [StandardNodeType.Dataset]: iconDataset,
  [StandardNodeType.DatasetDelete]: iconDatasetDelete,
  [StandardNodeType.DatasetWrite]: iconDatasetWrite,
  [StandardNodeType.CreateMessage]: iconCreateMessage,
  [StandardNodeType.DeleteMessage]: iconDeleteMessage,
  [StandardNodeType.UpdateMessage]: iconUpdateMessage,
};

export const getNodeIcon = (nodeType: StandardNodeType) =>
  NODE_ICON_MAP[nodeType] || '';
